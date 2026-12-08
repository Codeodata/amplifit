import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { headers } from "next/headers";
import { eq, asc } from "drizzle-orm";
import { z } from "zod";
import { converseText } from "@/lib/ai/bedrock";
import type { Message } from "@aws-sdk/client-bedrock-runtime";

const bodySchema = z.object({
  message: z.string().min(1).max(2000),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() }))
    .max(12)
    .optional(),
});

const DAYS = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body", issues: parsed.error.issues }, { status: 400 });
  }
  const { message, history } = parsed.data;

  const db = getDb();

  // Rutina vigente del alumno (client_day_exercise → exercise).
  const rows = await db
    .select({
      dayOfWeek: schema.clientDayExercise.dayOfWeek,
      name: schema.exercise.name,
      muscleGroup: schema.exercise.muscleGroup,
      sets: schema.clientDayExercise.sets,
      reps: schema.clientDayExercise.reps,
      orderIndex: schema.clientDayExercise.orderIndex,
    })
    .from(schema.clientDayExercise)
    .innerJoin(schema.exercise, eq(schema.clientDayExercise.exerciseId, schema.exercise.id))
    .where(eq(schema.clientDayExercise.clientId, session.user.id))
    .orderBy(asc(schema.clientDayExercise.dayOfWeek), asc(schema.clientDayExercise.orderIndex));

  const byDay = rows.reduce<Record<number, string[]>>((acc, r) => {
    (acc[r.dayOfWeek] ??= []).push(`${r.name} — ${r.sets}x${r.reps}`);
    return acc;
  }, {});
  const routineText = Object.keys(byDay).length
    ? Object.entries(byDay)
        .map(([d, exs]) => `${DAYS[Number(d)] ?? `Día ${d}`}: ${exs.join("; ")}`)
        .join("\n")
    : "(El alumno todavía no tiene una rutina asignada.)";

  const system =
    "Sos el coach de IA de AmpliFit, asistente de un alumno de gimnasio. Respondé en español, " +
    "claro y motivador, en 1-3 párrafos cortos. Usás la rutina del alumno como contexto. " +
    "Si sugerís sustituir un ejercicio, proponé alternativas equivalentes y seguras del mismo grupo muscular. " +
    "Para dolor o lesiones, recomendá consultar a un profesional; no das diagnósticos médicos. " +
    "No inventás que el alumno hizo cosas que no están en los datos.\n\n" +
    `Rutina actual del alumno:\n${routineText}`;

  const messages: Message[] = [
    ...(history ?? []).map(
      (h): Message => ({ role: h.role, content: [{ text: h.content }] }),
    ),
    { role: "user", content: [{ text: message }] },
  ];

  try {
    const reply = await converseText({ system, messages, maxTokens: 800, temperature: 0.6 });
    return NextResponse.json({ reply });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const notAuthorized = /not allowed|authoriz|access|denied/i.test(msg);
    return NextResponse.json(
      {
        error: notAuthorized
          ? "El coach IA no está disponible: falta habilitar el acceso a Claude en Amazon Bedrock (us-east-1)."
          : "El coach IA no pudo responder ahora.",
        detail: msg,
      },
      { status: 503 },
    );
  }
}
