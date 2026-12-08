"use client";

/* Filas de ejercicios + chips de músculo compartidos entre el dashboard
   (rutina de hoy) y la biblioteca de plantillas. Mismo lenguaje visual que
   el resumen de rutina del alumno. */

export type RoutineExercise = {
  id: string;
  section: "warmup" | "main";
  orderIndex: number;
  sets: number;
  reps: string;
  weightKg: string | null;
  exerciseName: string;
  muscleGroup: string;
};

export const MG_COLOR: Record<string, string> = {
  chest: "var(--c-red)", back: "var(--c-blue)", shoulders: "var(--c-purple)",
  arms: "var(--c-orange)", legs: "var(--c-green)", core: "var(--c-yellow)",
  cardio: "var(--c-pink)", full_body: "var(--c-lime)",
};
export const MG_LABEL: Record<string, string> = {
  chest: "Pecho", back: "Espalda", shoulders: "Hombros", arms: "Brazos",
  legs: "Piernas", core: "Core", cardio: "Cardio", full_body: "Cuerpo completo",
};

export const sortedEx = (ex: RoutineExercise[]) =>
  [...ex].sort((a, b) =>
    a.section === b.section ? a.orderIndex - b.orderIndex : a.section === "warmup" ? -1 : 1);

export function muscleGroupsOf(ex: RoutineExercise[]): string[] {
  return [...new Set(ex.filter((e) => e.section === "main").map((e) => e.muscleGroup))];
}

export function MuscleChips({ groups }: { groups: string[] }) {
  if (groups.length === 0) return null;
  return (
    <div className="flex gap-1 flex-wrap">
      {groups.map((mg) => {
        const col = MG_COLOR[mg] ?? "var(--accent)";
        return (
          <span key={mg} className="text-2xs font-semibold px-1.5 py-px rounded"
            style={{ background: `color-mix(in srgb, ${col} 14%, transparent)`, color: col }}>
            {MG_LABEL[mg] ?? mg}
          </span>
        );
      })}
    </div>
  );
}

export function ExerciseRows({ exercises }: { exercises: RoutineExercise[] }) {
  return (
    <div className="px-1">
      {sortedEx(exercises).map((ex, i) => {
        const col = ex.section === "warmup"
          ? "var(--c-orange)"
          : (MG_COLOR[ex.muscleGroup] ?? "var(--accent)");
        return (
          <div key={ex.id} className="flex items-center gap-2 py-1.5"
            style={{ borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: col }} />
            <p className="flex-1 text-sm truncate" style={{ color: "var(--text)" }}>{ex.exerciseName}</p>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-extrabold tabular-nums"
                style={{ color: "var(--text-2)", fontFamily: "var(--font-display)" }}>
                {ex.sets}×{ex.reps}
              </span>
              {ex.weightKg && (
                <span className="text-xs font-semibold tabular-nums" style={{ color: "var(--accent)" }}>
                  {ex.weightKg}kg
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
