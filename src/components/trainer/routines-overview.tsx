"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Dumbbell, Flame, Users, ChevronDown, ChevronRight, ClipboardList,
  CalendarDays, User, Pencil, CalendarOff, Venus, Mars,
} from "lucide-react";
import {
  ExerciseRows, MuscleChips, muscleGroupsOf, type RoutineExercise,
} from "./routine-exercise-rows";

/* ─── Tipos (vienen de /api/trainer/weekly-schedule/summary) ─────────────── */

type Audience = "chicas" | "chicos" | null;
type Frequency = "2dias" | "3dias" | "pase_libre" | null;

type Student = { blockId: string; clientId: string; clientName: string | null };
type Block = {
  dayOfWeek: number; planDayId: string; planDayName: string | null; dayNumber: number;
  planId: string; planName: string; planCategory: string;
  audience: Audience; frequency: Frequency;
  studentCount: number; students: Student[]; exercises: RoutineExercise[];
};

/* ─── Estilo por género (misma convención que la biblioteca de plantillas) ── */

type GenderStyle = { key: "chicas" | "chicos" | "general"; label: string; color: string; bg: string; border: string; Icon: typeof Venus };
const GENDER: Record<"chicas" | "chicos" | "general", GenderStyle> = {
  chicas:  { key: "chicas",  label: "Mujeres", color: "var(--c-pink)", bg: "var(--c-pink-bg)", border: "rgba(244,114,182,0.30)", Icon: Venus },
  chicos:  { key: "chicos",  label: "Hombres", color: "var(--c-blue)", bg: "var(--c-blue-bg)", border: "rgba(96,165,250,0.30)", Icon: Mars },
  general: { key: "general", label: "General", color: "var(--c-lime)", bg: "var(--c-lime-bg)", border: "rgba(196,241,53,0.28)", Icon: Users },
};
const gen = (a: Audience): GenderStyle => GENDER[a ?? "general"];

/* ─── Frecuencia ──────────────────────────────────────────────────────────── */

type FreqFilter = "all" | "2dias" | "3dias" | "pase_libre";
const FREQ_LABEL: Record<"2dias" | "3dias" | "pase_libre", string> = {
  "2dias": "2 días", "3dias": "3 días", "pase_libre": "Pase libre",
};

const DAY_FULL = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const todayDow = (): number => { const d = new Date().getDay(); return d === 0 ? 7 : d; };

/* ─── Avatares apilados ───────────────────────────────────────────────────── */

function AvatarStack({ students, color }: { students: Student[]; color: string }) {
  const shown = students.slice(0, 5);
  const extra = students.length - shown.length;
  return (
    <div className="flex items-center">
      {shown.map((s, i) => (
        <div key={s.blockId} className="w-6 h-6 rounded-full flex items-center justify-center text-2xs font-extrabold shrink-0"
          style={{
            background: color, color: "#0a0a0a",
            marginLeft: i === 0 ? 0 : -6, border: "2px solid var(--bg-panel)", zIndex: shown.length - i,
          }}>
          {s.clientName?.[0]?.toUpperCase() ?? "?"}
        </div>
      ))}
      {extra > 0 && (
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-2xs font-extrabold shrink-0"
          style={{ background: "var(--bg-hover)", color: "var(--text-2)", marginLeft: -6, border: "2px solid var(--bg-panel)" }}>
          +{extra}
        </div>
      )}
    </div>
  );
}

/* ─── Encabezado de grupo de género ───────────────────────────────────────── */

function GenderHeader({ g, count, unit }: { g: GenderStyle; count: number; unit: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: g.bg, border: `1px solid ${g.border}` }}>
        <g.Icon className="h-4 w-4" style={{ color: g.color }} />
      </div>
      <h3 className="text-sm font-extrabold uppercase tracking-wide shrink-0"
        style={{ color: g.color, fontFamily: "var(--font-display)" }}>{g.label}</h3>
      <span className="text-2xs font-bold px-2 py-0.5 rounded-full shrink-0"
        style={{ background: g.bg, color: g.color }}>
        {count} {unit}{count !== 1 ? "s" : ""}
      </span>
      <div className="flex-1 h-px rounded-full" style={{ background: g.border }} />
    </div>
  );
}

/* ─── Tarjeta de serie (una rutina-día compartida por un grupo) ───────────── */

function SeriesCard({ block }: { block: Block }) {
  const [open, setOpen] = useState(true);
  const g = gen(block.audience);
  const muscles = useMemo(() => muscleGroupsOf(block.exercises), [block.exercises]);
  const title = block.planDayName ?? `Día ${block.dayNumber}`;

  return (
    <div className="rounded-2xl overflow-hidden flex flex-col"
      style={{ border: `1px solid ${g.border}`, background: "var(--bg-panel)" }}>

      {/* Header */}
      <div className="px-3.5 py-3 flex items-start gap-2.5" style={{ background: g.bg }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "var(--bg-panel)", border: `1px solid ${g.border}` }}>
          {block.planCategory === "calentamiento"
            ? <Flame className="h-4 w-4" style={{ color: g.color }} />
            : <Dumbbell className="h-4 w-4" style={{ color: g.color }} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-extrabold leading-tight truncate"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>{title}</p>
          <div className="flex items-center gap-1.5 mt-1 min-w-0 flex-wrap">
            {block.frequency && (
              <span className="text-2xs font-bold px-1.5 py-px rounded shrink-0"
                style={{ background: "var(--bg-panel)", color: g.color, border: `1px solid ${g.border}` }}>
                {FREQ_LABEL[block.frequency]}
              </span>
            )}
            <span className="text-2xs font-bold uppercase px-1.5 py-px rounded shrink-0"
              style={{ background: "var(--bg-panel)", color: "var(--text-3)" }}>{block.planCategory}</span>
          </div>
        </div>
      </div>

      {/* Alumnos + músculos */}
      <div className="px-3.5 py-3 flex flex-col gap-2.5 flex-1">
        <div className="flex items-center gap-2">
          {block.students.length > 0
            ? <AvatarStack students={block.students} color={g.color} />
            : <Users className="h-4 w-4" style={{ color: "var(--text-3)" }} />}
          <span className="text-xs font-semibold" style={{ color: "var(--text-2)" }}>
            {block.students.length === 0
              ? "Sin alumnos"
              : `${block.students.length} alumno${block.students.length !== 1 ? "s" : ""}`}
          </span>
        </div>

        <MuscleChips groups={muscles} />

        {block.students.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {block.students.map((s) => (
              <span key={s.blockId} className="text-2xs font-semibold px-1.5 py-0.5 rounded-md"
                style={{ background: "var(--bg-hover)", color: "var(--text-2)" }}>
                {s.clientName ?? "Alumno"}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Ejercicios (desplegable) */}
      <button type="button" onClick={() => setOpen((v) => !v)}
        className="px-3.5 py-2.5 flex items-center gap-2 cursor-pointer text-left"
        style={{ borderTop: "1px solid var(--border)" }}>
        <Dumbbell className="h-3.5 w-3.5 shrink-0" style={{ color: g.color }} />
        <span className="text-xs font-bold flex-1" style={{ color: "var(--text-2)" }}>
          {block.exercises.length} ejercicio{block.exercises.length !== 1 ? "s" : ""}
        </span>
        {open ? <ChevronDown className="h-4 w-4" style={{ color: "var(--text-3)" }} />
              : <ChevronRight className="h-4 w-4" style={{ color: "var(--text-3)" }} />}
      </button>
      {open && (
        <div className="px-2.5 pb-2.5 soft-fade">
          {block.exercises.length === 0
            ? <p className="text-xs px-1 py-2" style={{ color: "var(--text-3)" }}>Sin ejercicios cargados.</p>
            : <ExerciseRows exercises={block.exercises} />}
        </div>
      )}
    </div>
  );
}

/* ─── Agrupar por género (conservando el orden Mujeres → Hombres → General) ── */

function groupByGender<T extends { audience: Audience }>(items: T[]) {
  return (["chicas", "chicos", "general"] as const)
    .map((key) => ({
      g: GENDER[key],
      items: items.filter((x) => (x.audience ?? "general") === key),
    }))
    .filter((grp) => grp.items.length > 0);
}

/* ─── Vista "por día" — rutinas agrupadas por género ──────────────────────── */

function BySeries({ blocks }: { blocks: Block[] }) {
  const groups = groupByGender(blocks);
  return (
    <div className="flex flex-col gap-6">
      {groups.map(({ g, items }) => {
        const sorted = [...items].sort((a, b) => b.studentCount - a.studentCount);
        return (
          <div key={g.key}>
            <GenderHeader g={g} count={items.length} unit="rutina" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sorted.map((b) => <SeriesCard key={`${b.dayOfWeek}-${b.planDayId}`} block={b} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Vista "por alumno" — agrupada por género ────────────────────────────── */

type StudentToday = {
  clientId: string;
  clientName: string | null;
  audience: Audience;
  days: { title: string; category: string; exercises: RoutineExercise[] }[];
};

function buildStudentsToday(blocks: Block[]): StudentToday[] {
  const map = new Map<string, StudentToday>();
  for (const b of blocks) {
    for (const s of b.students) {
      let sw = map.get(s.clientId);
      if (!sw) { sw = { clientId: s.clientId, clientName: s.clientName, audience: b.audience, days: [] }; map.set(s.clientId, sw); }
      sw.days.push({ title: b.planDayName ?? `Día ${b.dayNumber}`, category: b.planCategory, exercises: b.exercises });
    }
  }
  return [...map.values()].sort((a, b) => (a.clientName ?? "").localeCompare(b.clientName ?? ""));
}

function StudentRow({ sw, color }: { sw: StudentToday; color: string }) {
  const [open, setOpen] = useState(true);
  const g = gen(sw.audience);
  const exerciseTotal = sw.days.reduce((n, d) => n + d.exercises.length, 0);
  const muscles = useMemo(() => muscleGroupsOf(sw.days.flatMap((d) => d.exercises)), [sw.days]);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${g.border}`, background: "var(--bg-panel)" }}>
      <button type="button" onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-3.5 py-3 text-left cursor-pointer">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0"
          style={{ background: g.bg, color, border: `1px solid ${g.border}` }}>
          {sw.clientName?.[0]?.toUpperCase() ?? "?"}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold truncate" style={{ color: "var(--text)" }}>{sw.clientName ?? "Alumno"}</p>
          <p className="text-2xs" style={{ color: "var(--text-3)" }}>
            {sw.days.map((d) => d.title).join(" · ")} — {exerciseTotal} ejercicio{exerciseTotal !== 1 ? "s" : ""}
          </p>
        </div>
        {open ? <ChevronDown className="h-4 w-4 shrink-0" style={{ color: "var(--text-3)" }} />
              : <ChevronRight className="h-4 w-4 shrink-0" style={{ color: "var(--text-3)" }} />}
      </button>

      {!open && muscles.length > 0 && (
        <div className="px-3.5 pb-3 -mt-1"><MuscleChips groups={muscles} /></div>
      )}

      {open && (
        <div className="px-3.5 pb-3.5 flex flex-col gap-2.5 soft-fade" style={{ borderTop: "1px solid var(--border)" }}>
          {sw.days.map((d, i) => (
            <div key={`${d.title}-${i}`} className="rounded-xl overflow-hidden mt-2.5" style={{ border: `1px solid ${g.border}` }}>
              <div className="px-3 py-2 flex items-center gap-2" style={{ background: g.bg }}>
                <span className="text-xs font-extrabold truncate" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
                  {d.title}
                </span>
                <span className="text-2xs font-bold uppercase px-1.5 py-px rounded ml-auto shrink-0"
                  style={{ background: "var(--bg-panel)", color: "var(--text-3)" }}>{d.category}</span>
              </div>
              <div className="px-2.5 py-1.5">
                {d.exercises.length === 0
                  ? <p className="text-xs px-1 py-1.5" style={{ color: "var(--text-3)" }}>Sin ejercicios.</p>
                  : <ExerciseRows exercises={d.exercises} />}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ByStudent({ blocks }: { blocks: Block[] }) {
  const students = useMemo(() => buildStudentsToday(blocks), [blocks]);
  const groups = useMemo(() => groupByGender(students), [students]);
  return (
    <div className="flex flex-col gap-6">
      {groups.map(({ g, items }) => (
        <div key={g.key}>
          <GenderHeader g={g} count={items.length} unit="alumno" />
          <div className="flex flex-col gap-2.5">
            {items.map((sw) => <StudentRow key={sw.clientId} sw={sw} color={g.color} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Sección principal ───────────────────────────────────────────────────── */

export function RoutinesOverview() {
  const [summary, setSummary] = useState<Block[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"dia" | "alumno">("dia");
  const [freq, setFreq] = useState<FreqFilter>("all");
  const [today] = useState(todayDow);

  useEffect(() => {
    fetch("/api/trainer/weekly-schedule/summary")
      .then((r) => r.json())
      .then((d) => setSummary((d as { summary?: Block[] }).summary ?? []))
      .catch(() => setSummary([]))
      .finally(() => setLoading(false));
  }, []);

  const todayBlocks = useMemo(() => summary.filter((b) => b.dayOfWeek === today), [summary, today]);
  const blocks = useMemo(
    () => todayBlocks.filter((b) => freq === "all" || b.frequency === freq),
    [todayBlocks, freq],
  );
  const dayName = DAY_FULL[today] ?? "Hoy";
  const totalSeries = blocks.length;
  const totalStudents = useMemo(
    () => new Set(blocks.flatMap((b) => b.students.map((s) => s.clientId))).size,
    [blocks],
  );

  // Conteo por frecuencia (sobre el día de hoy, sin el filtro aplicado)
  const freqCounts = useMemo(() => {
    const c: Record<FreqFilter, number> = { all: todayBlocks.length, "2dias": 0, "3dias": 0, "pase_libre": 0 };
    for (const b of todayBlocks) if (b.frequency) c[b.frequency] += 1;
    return c;
  }, [todayBlocks]);

  const FREQ_OPTS: { id: FreqFilter; label: string }[] = [
    { id: "all", label: "Todas" },
    { id: "2dias", label: "2 días" },
    { id: "3dias", label: "3 días" },
    { id: "pase_libre", label: "Pase libre" },
  ];

  return (
    <section>
      {/* Encabezado + botón editar */}
      <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
        <div className="flex items-center gap-2.5 min-w-0">
          <h2 className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--text-3)" }}>
            Rutinas de hoy — {dayName}
          </h2>
          {!loading && totalSeries > 0 && (
            <span className="text-2xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
              {view === "dia"
                ? `${totalSeries} rutina${totalSeries !== 1 ? "s" : ""}`
                : `${totalStudents} alumno${totalStudents !== 1 ? "s" : ""}`}
            </span>
          )}
        </div>
        <Link href="/trainer/routines"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold btn-accent shrink-0"
          style={{ touchAction: "manipulation" }}>
          <Pencil className="h-4 w-4" /> Editar rutinas
        </Link>
      </div>

      {/* Controles: toggle vista + filtros de frecuencia */}
      <div className="flex items-center gap-2.5 mb-5 flex-wrap">
        {/* Toggle serie / alumno */}
        <div className="inline-flex p-1 rounded-xl shrink-0"
          style={{ background: "var(--bg-panel)", border: "1px solid var(--border)" }}>
          {([
            { id: "dia", label: "Por día", icon: CalendarDays },
            { id: "alumno", label: "Por alumno", icon: User },
          ] as const).map((opt) => {
            const active = view === opt.id;
            return (
              <button key={opt.id} type="button" onClick={() => setView(opt.id)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors"
                style={{
                  background: active ? "var(--accent)" : "transparent",
                  color: active ? "var(--accent-fg)" : "var(--text-3)",
                  touchAction: "manipulation",
                }}>
                <opt.icon className="h-3.5 w-3.5" /> {opt.label}
              </button>
            );
          })}
        </div>

        {/* Filtros por frecuencia del plan */}
        <div className="inline-flex p-1 rounded-xl flex-wrap"
          style={{ background: "var(--bg-panel)", border: "1px solid var(--border)" }}>
          {FREQ_OPTS.map((opt) => {
            const active = freq === opt.id;
            const n = freqCounts[opt.id];
            const disabled = opt.id !== "all" && n === 0;
            return (
              <button key={opt.id} type="button" disabled={disabled}
                onClick={() => setFreq(opt.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                style={{
                  background: active ? "var(--accent)" : "transparent",
                  color: active ? "var(--accent-fg)" : disabled ? "var(--text-4, var(--border-strong))" : "var(--text-3)",
                  cursor: disabled ? "default" : "pointer",
                  opacity: disabled ? 0.45 : 1,
                  touchAction: "manipulation",
                }}>
                {opt.label}
                <span className="text-2xs tabular-nums font-bold px-1.5 rounded-full"
                  style={{ background: active ? "rgba(0,0,0,0.18)" : "var(--bg-hover)", color: active ? "var(--accent-fg)" : "var(--text-3)" }}>
                  {n}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenido */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[0, 1].map((i) => (
            <div key={i} className="h-40 rounded-2xl animate-pulse" style={{ background: "var(--bg-panel)" }} />
          ))}
        </div>
      ) : totalSeries === 0 ? (
        <div className="rounded-2xl p-8 flex flex-col items-center gap-3 text-center"
          style={{ background: "var(--bg-panel)", border: "1px solid var(--border)" }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: "var(--accent-soft)" }}>
            <CalendarOff className="h-6 w-6" style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <p className="text-sm font-extrabold" style={{ color: "var(--text)" }}>
              {todayBlocks.length === 0
                ? "Hoy no hay rutinas asignadas"
                : "Ninguna rutina con este filtro"}
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--text-3)" }}>
              {todayBlocks.length === 0
                ? `Ninguna rutina está programada para el ${dayName.toLowerCase()}. Asigná o ajustá rutinas desde Rutinas.`
                : "Probá con otra frecuencia o mirá todas las rutinas del día."}
            </p>
          </div>
          {todayBlocks.length === 0 ? (
            <Link href="/trainer/routines"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold btn-accent mt-1"
              style={{ touchAction: "manipulation" }}>
              <ClipboardList className="h-4 w-4" /> Ir a Rutinas
            </Link>
          ) : (
            <button type="button" onClick={() => setFreq("all")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold btn-accent mt-1"
              style={{ touchAction: "manipulation" }}>
              Ver todas
            </button>
          )}
        </div>
      ) : view === "dia" ? (
        <BySeries blocks={blocks} />
      ) : (
        <ByStudent blocks={blocks} />
      )}
    </section>
  );
}
