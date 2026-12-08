import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { converseStructured } from "@/lib/ai/bedrock";

// Entrada del profe para describir al alumno.
const inputSchema = z.object({
  goal: z.string().min(1),               // "hipertrofia", "bajar grasa", "fuerza"...
  level: z.enum(["beginner", "intermediate", "advanced"]).default("intermediate"),
  daysPerWeek: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(5)]).default(3),
  equipment: z.string().optional(),      // "gimnasio completo", "solo mancuernas", "sin equipo"
  injuries: z.string().optional(),       // "molestia de hombro", "rodilla"...
  audience: z.enum(["chicas", "chicos"]).nullable().optional(),
  frequency: z.enum(["2dias", "3dias", "pase_libre"]).nullable().optional(),
});

// Salida estructurada (misma forma que /api/trainer/plans para reusar su guardado).
const aiPlanSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional().default(""),
  category: z.enum(["calentamiento", "funcional", "musculación"]).default("musculación"),
  days: z
    .array(
      z.object({
        name: z.string(),
        dayOfWeek: z.number().int().min(1).max(6).nullable().optional(),
        exercises: z
          .array(
            z.object({
              exerciseName: z.string().min(1),
              section: z.enum(["warmup", "main"]).default("main"),
              sets: z.number().int().min(1).max(20),
              reps: z.string().min(1),
              restSeconds: z.number().int().nullable().optional(),
              notes: z.string().nullable().optional(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

// JSON Schema para el tool use de Bedrock (equivalente al zod de arriba).
const bedrockJsonSchema = {
  type: "object",
  properties: {
    name: { type: "string", description: "Nombre del plan" },
    description: { type: "string" },
    category: { type: "string", enum: ["calentamiento", "funcional", "musculación"] },
    days: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "Ej: 'Día 1 — Empuje'" },
          dayOfWeek: { type: ["integer", "null"], description: "1=Lun … 6=Sáb o null" },
          exercises: {
            type: "array",
            items: {
              type: "object",
              properties: {
                exerciseName: { type: "string", description: "DEBE ser un nombre EXACTO del catálogo provisto" },
                section: { type: "string", enum: ["warmup", "main"] },
                sets: { type: "integer" },
                reps: { type: "string", description: "'10', '8-12', 'AMRAP'" },
                restSeconds: { type: ["integer", "null"] },
                notes: { type: ["string", "null"] },
              },
              required: ["exerciseName", "section", "sets", "reps"],
            },
          },
        },
        required: ["name", "exercises"],
      },
    },
  },
  required: ["name", "days"],
} as const;

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.role !== "trainer") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = inputSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body", issues: parsed.error.issues }, { status: 400 });
  }
  const { goal, level, daysPerWeek, equipment, injuries, audience, frequency } = parsed.data;

  const db = getDb();

  // Catálogo real (sin estiramientos) para que la IA no invente ejercicios.
  const catalog = await db
    .select({
      name: schema.exercise.name,
      muscleGroup: schema.exercise.muscleGroup,
    })
    .from(schema.exercise)
    .where(eq(schema.exercise.isStretch, false))
    .orderBy(schema.exercise.muscleGroup, schema.exercise.name);

  if (catalog.length === 0) {
    return NextResponse.json({ error: "La biblioteca de ejercicios está vacía." }, { status: 400 });
  }

  const nameSet = new Map(catalog.map((e) => [e.name.toLowerCase(), e.name]));
  const catalogByGroup = catalog.reduce<Record<string, string[]>>((acc, e) => {
    (acc[e.muscleGroup] ??= []).push(e.name);
    return acc;
  }, {});
  const catalogText = Object.entries(catalogByGroup)
    .map(([grp, names]) => `## ${grp}\n${names.join(", ")}`)
    .join("\n\n");

  const system =
    "Sos un entrenador personal experto. Diseñás rutinas seguras y efectivas usando ÚNICAMENTE " +
    "los ejercicios del catálogo provisto (por su nombre EXACTO). No inventás ejercicios. " +
    "Distribuís el volumen según el objetivo, nivel y días por semana, incluís un breve calentamiento " +
    "(section 'warmup') y respetás lesiones evitando ejercicios que las compliquen.";

  const prompt =
    `Catálogo de ejercicios disponibles (elegí nombres EXACTOS de acá):\n\n${catalogText}\n\n` +
    `Diseñá una rutina de ${daysPerWeek} día(s) por semana.\n` +
    `Objetivo: ${goal}\nNivel: ${level}\n` +
    (equipment ? `Equipo: ${equipment}\n` : "") +
    (injuries ? `Lesiones/limitaciones a respetar: ${injuries}\n` : "") +
    (audience ? `Público: ${audience}\n` : "") +
    `Devolvé ${daysPerWeek} día(s), cada uno con 1 calentamiento y 4-7 ejercicios principales, ` +
    `con sets, reps y descanso (restSeconds) apropiados al nivel.`;

  let raw: unknown;
  try {
    raw = await converseStructured({
      system,
      prompt,
      toolName: "crear_rutina",
      toolDescription: "Devuelve una rutina estructurada usando ejercicios del catálogo.",
      jsonSchema: bedrockJsonSchema as unknown as Record<string, unknown>,
      maxTokens: 4096,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const notAuthorized = /not allowed|authoriz|access|denied|AccessDenied/i.test(msg);
    return NextResponse.json(
      {
        error: notAuthorized
          ? "IA no disponible: habilitá el acceso a los modelos Claude en Amazon Bedrock (us-east-1)."
          : "No se pudo generar la rutina.",
        detail: msg,
      },
      { status: 503 },
    );
  }

  const draft = aiPlanSchema.safeParse(raw);
  if (!draft.success) {
    return NextResponse.json(
      { error: "La IA devolvió una estructura inválida.", issues: draft.error.issues },
      { status: 502 },
    );
  }

  // Filtrar a ejercicios REALES del catálogo (normaliza el nombre al exacto).
  let dropped = 0;
  const days = draft.data.days
    .map((day) => ({
      ...day,
      exercises: day.exercises
        .map((ex) => {
          const real = nameSet.get(ex.exerciseName.toLowerCase());
          if (!real) {
            dropped++;
            return null;
          }
          return { ...ex, exerciseName: real };
        })
        .filter((e): e is NonNullable<typeof e> => e !== null),
    }))
    .filter((day) => day.exercises.length > 0);

  if (days.length === 0) {
    return NextResponse.json({ error: "La IA no usó ejercicios del catálogo." }, { status: 502 });
  }

  // Borrador listo para que el profe revise y guarde con POST /api/trainer/plans.
  return NextResponse.json({
    draft: {
      name: draft.data.name,
      description: draft.data.description,
      category: draft.data.category,
      audience: audience ?? null,
      frequency: frequency ?? null,
      daysPerWeek,
      days,
    },
    meta: { exercisesDropped: dropped, catalogSize: catalog.length },
  });
}
