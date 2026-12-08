"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, X, Loader2, Save, RotateCcw } from "lucide-react";

type DraftExercise = {
  exerciseName: string;
  section: "warmup" | "main";
  sets: number;
  reps: string;
  restSeconds?: number | null;
  notes?: string | null;
};
type DraftDay = { name: string; dayOfWeek?: number | null; exercises: DraftExercise[] };
type Draft = {
  name: string;
  description?: string;
  category: "calentamiento" | "funcional" | "musculación";
  audience?: "chicas" | "chicos" | null;
  frequency?: "2dias" | "3dias" | "pase_libre" | null;
  daysPerWeek: number;
  days: DraftDay[];
};

const panel = { background: "var(--bg-panel)", border: "1px solid var(--border)" };

export function GenerateRoutineAI() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  const [goal, setGoal] = useState("Hipertrofia general");
  const [level, setLevel] = useState<"beginner" | "intermediate" | "advanced">("intermediate");
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  const [equipment, setEquipment] = useState("Gimnasio completo");
  const [injuries, setInjuries] = useState("");

  function reset() {
    setDraft(null);
    setError(null);
  }

  async function generate() {
    setLoading(true);
    setError(null);
    setDraft(null);
    try {
      const res = await fetch("/api/trainer/ai/generate-routine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, level, daysPerWeek, equipment, injuries: injuries || undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo generar la rutina.");
        return;
      }
      setDraft(data.draft as Draft);
    } catch {
      setError("Error de red al generar la rutina.");
    } finally {
      setLoading(false);
    }
  }

  async function save() {
    if (!draft) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/trainer/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo guardar la plantilla.");
        return;
      }
      setOpen(false);
      reset();
      router.push(`/trainer/plans/${data.id}`);
      router.refresh();
    } catch {
      setError("Error de red al guardar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shrink-0"
        style={{ background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }}
      >
        <Sparkles className="h-4 w-4" style={{ color: "#f472b6" }} />
        Generar con IA
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4"
          style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={() => !loading && !saving && setOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl p-6 my-8"
            style={panel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-extrabold text-lg flex items-center gap-2" style={{ color: "var(--text)" }}>
                <Sparkles className="h-5 w-5" style={{ color: "#f472b6" }} /> Generar rutina con IA
              </h2>
              <button onClick={() => setOpen(false)} style={{ color: "var(--text-3)" }}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {!draft && (
              <div className="flex flex-col gap-4">
                <Field label="Objetivo">
                  <input value={goal} onChange={(e) => setGoal(e.target.value)} style={inputStyle} />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Nivel">
                    <select value={level} onChange={(e) => setLevel(e.target.value as typeof level)} style={inputStyle}>
                      <option value="beginner">Principiante</option>
                      <option value="intermediate">Intermedio</option>
                      <option value="advanced">Avanzado</option>
                    </select>
                  </Field>
                  <Field label="Días por semana">
                    <select value={daysPerWeek} onChange={(e) => setDaysPerWeek(Number(e.target.value))} style={inputStyle}>
                      {[1, 2, 3, 5].map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="Equipo disponible">
                  <input value={equipment} onChange={(e) => setEquipment(e.target.value)} style={inputStyle} />
                </Field>
                <Field label="Lesiones / limitaciones (opcional)">
                  <input value={injuries} onChange={(e) => setInjuries(e.target.value)} placeholder="ej: molestia de hombro" style={inputStyle} />
                </Field>

                {error && <p className="text-sm" style={{ color: "#f87171" }}>{error}</p>}

                <button
                  onClick={generate}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold mt-1"
                  style={{ background: "var(--accent)", color: "var(--accent-fg)", opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Generando…</> : <><Sparkles className="h-4 w-4" /> Generar borrador</>}
                </button>
              </div>
            )}

            {draft && (
              <div className="flex flex-col gap-4">
                <div>
                  <p className="font-bold text-base" style={{ color: "var(--text)" }}>{draft.name}</p>
                  {draft.description && <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{draft.description}</p>}
                </div>
                <div className="flex flex-col gap-3 max-h-[46vh] overflow-y-auto pr-1">
                  {draft.days.map((day, i) => (
                    <div key={i} className="rounded-xl p-3" style={{ background: "var(--bg-hover)" }}>
                      <p className="font-bold text-sm mb-2" style={{ color: "var(--text)" }}>{day.name}</p>
                      <ul className="flex flex-col gap-1">
                        {day.exercises.map((ex, j) => (
                          <li key={j} className="text-sm flex items-center justify-between gap-2" style={{ color: "var(--text-2)" }}>
                            <span>{ex.section === "warmup" ? "🔥 " : ""}{ex.exerciseName}</span>
                            <span style={{ color: "var(--text-3)" }}>{ex.sets}×{ex.reps}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {error && <p className="text-sm" style={{ color: "#f87171" }}>{error}</p>}

                <div className="flex gap-3">
                  <button
                    onClick={reset}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold"
                    style={{ background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }}
                  >
                    <RotateCcw className="h-4 w-4" /> Rehacer
                  </button>
                  <button
                    onClick={save}
                    disabled={saving}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold"
                    style={{ background: "var(--accent)", color: "var(--accent-fg)", opacity: saving ? 0.7 : 1 }}
                  >
                    {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Guardando…</> : <><Save className="h-4 w-4" /> Guardar plantilla</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.6rem 0.8rem",
  borderRadius: "0.6rem",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  fontSize: "0.875rem",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--text-3)" }}>{label}</span>
      {children}
    </label>
  );
}
