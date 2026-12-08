import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { headers } from "next/headers";
import { eq, and, ne } from "drizzle-orm";
import { z } from "zod";
import { converseStructured } from "@/lib/ai/bedrock";

const bodySchema = z.object({
  exerciseName: z.string().min(1),
  constraint: z.string().max(300).optional(), // "sin equipo", "me duele el hombro"...
});

const outSchema = z.object({
  alternatives: z
    .array(z.object({ exerciseName: z.string(), reason: z.string() }))
    .min(1),
});

const jsonSchema = {
  type: "object",
  properties: {
    alternatives: {
      type: "array",
      items: {
        type: "object",
        properties: {
          exerciseName: { type: "string", description: "Nombre EXACTO de la lista de candidatos" },
          reason: { type: "string", description: "Por qué es una buena alternativa (1 frase)" },
        },
        required: ["exerciseName", "reason"],
      },
    },
  },
  required: ["alternatives"],
} as const;

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body", issues: parsed.error.issues }, { status: 400 });
  }
  const { exerciseName, constraint } = parsed.data;

  const db = getDb();

  const [orig] = await db
    .select({ id: schema.exercise.id, muscleGroup: schema.exercise.muscleGroup })
    .from(schema.exercise)
    .where(eq(schema.exercise.name, exerciseName))
    .limit(1);

  if (!orig) {
    return NextResponse.json({ error: "Ejercicio no encontrado en la biblioteca." }, { status: 404 });
  }

  // Candidatos: mismo grupo muscular, no estiramientos, distinto al original.
  const candidates = await db
    .select({ name: schema.exercise.name })
    .from(schema.exercise)
    .where(
      and(
        eq(schema.exercise.muscleGroup, orig.muscleGroup),
        eq(schema.exercise.isStretch, false),
        ne(schema.exercise.id, orig.id),
      ),
    );

  if (candidates.length === 0) {
    return NextResponse.json({ alternatives: [], meta: { reason: "no_candidates" } });
  }

  const candidateNames = candidates.map((c) => c.name);
  const nameSet = new Map(candidateNames.map((n) => [n.toLowerCase(), n]));

  const system =
    "Sos un entrenador experto. Elegís sustituciones de ejercicios SOLO de la lista de candidatos " +
    "(mismo grupo muscular), por su nombre exacto. Devolvés hasta 3, priorizando seguridad y la restricción dada.";
  const prompt =
    `Ejercicio a sustituir: ${exerciseName} (grupo ${orig.muscleGroup}).\n` +
    (constraint ? `Restricción: ${constraint}.\n` : "") +
    `Candidatos válidos:\n${candidateNames.join(", ")}\n\n` +
    `Elegí hasta 3 alternativas (nombre EXACTO de la lista) con una razón breve cada una.`;

  let raw: unknown;
  try {
    raw = await converseStructured({
      system,
      prompt,
      toolName: "sugerir_sustituciones",
      toolDescription: "Devuelve alternativas de ejercicio de la lista de candidatos.",
      jsonSchema: jsonSchema as unknown as Record<string, unknown>,
      maxTokens: 700,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const notAuthorized = /not allowed|authoriz|access|denied/i.test(msg);
    return NextResponse.json(
      {
        error: notAuthorized
          ? "IA no disponible: habilitá el acceso a Claude en Amazon Bedrock (us-east-1)."
          : "No se pudieron sugerir sustituciones.",
        detail: msg,
      },
      { status: 503 },
    );
  }

  const out = outSchema.safeParse(raw);
  if (!out.success) return NextResponse.json({ error: "Respuesta IA inválida." }, { status: 502 });

  // Mantener solo alternativas que estén en los candidatos reales.
  const alternatives = out.data.alternatives
    .map((a) => {
      const real = nameSet.get(a.exerciseName.toLowerCase());
      return real ? { exerciseName: real, reason: a.reason } : null;
    })
    .filter((a): a is NonNullable<typeof a> => a !== null)
    .slice(0, 3);

  return NextResponse.json({ alternatives, muscleGroup: orig.muscleGroup });
}
