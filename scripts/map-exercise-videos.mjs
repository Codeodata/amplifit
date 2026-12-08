/**
 * Mapea los ejercicios del gym (español) a los videos de free-exercise-db-api.
 * - 50% modelos masculinos / 50% femeninos (balanceado, respetando disponibilidad).
 * - Usa la URL real del dataset (entry.videos), verifica que cada video cargue (HEAD).
 * - Actualiza la DB local (video_url) y escribe scripts/exercise-videos.sql para prod.
 *
 * Uso: node --env-file=.env.development.local scripts/map-exercise-videos.mjs
 */
import pkg from "pg";
import fs from "node:fs";
const { Pool } = pkg;

const DATA_URL = "https://raw.githubusercontent.com/michael-lemarec/free-exercise-db-api/main/data/exercises.json";

// Español (como está en la DB) → nombre exacto del dataset (fallbacks después).
const EN = {
  "Aperturas con mancuernas": ["Dumbbell Fly"],
  "Fondos en paralelas": ["Chest Dips"],
  "Press de banca": ["Barbell Bench Press"],
  "Press inclinado mancuernas": ["Dumbbell Incline Bench Press"],
  "Press plano mancuernas": ["Decline Dumbbell Bench Press"],
  "Dominadas": ["Pull-Up (Wide Grip)", "Shoulder-Width Pull-Up", "Pull-Up / Chin-Up"],
  "Jalón al pecho": ["Wide Grip Cable Lat Pulldown"],
  "Peso muerto": ["Barbell Straight Leg Deadlift"],
  "Remo con barra": ["Barbell Underhand Bent-Over Row"],
  "Remo en polea sentado": ["Seated Cable Row (V-Grip)"],
  "Elevaciones frontales": ["Dumbbell Front Raise"],
  "Elevaciones laterales": ["Dumbbell Lateral Raise"],
  "Face pull": ["Cable Rear Delt Row (with rope)"],
  "Press Arnold": ["Dumbbell Arnold Press"],
  "Press militar": ["Military Press"],
  "Curl concentrado": ["Dumbbell Concentration Curl"],
  "Curl de bíceps con barra": ["Barbell Curl"],
  "Curl martillo": ["Dumbbell Cross Body Hammer Curl"],
  "Extensión de tríceps en polea": ["Cable Triceps Pushdown"],
  "Press francés": ["EZ Bar Lying Triceps Extension"],
  "Curl femoral": ["Lever Lying Leg Curl"],
  "Extensión de cuádriceps": ["Lever Leg Extension"],
  "Hip thrust": ["Glute Bridge"],
  "Peso muerto rumano": ["Dumbbell Stiff Leg Deadlift"],
  "Prensa de piernas": ["Close Feet Leg Press"],
  "Sentadilla con barra": ["Barbell Back Squat"],
  "Sentadilla goblet": ["Dumbbell Goblet Squat"],
  "Zancadas": ["Dumbbell Lunge"],
  "Crunch abdominal": ["Floor Crunch"],
  "Elevación de piernas colgado": ["Hanging Straight Leg Raise"],
  "Plancha": ["Front Plank"],
  "Rueda abdominal": ["Standing Wheel Rollout"],
  "Caminata en cinta": ["Treadmill Running"],
  "Salto a la soga": ["Jump Rope"],
};

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

console.log("Bajando dataset…");
const raw = await fetch(DATA_URL).then((r) => r.json());
const list = Array.isArray(raw) ? raw : raw.data ?? raw.exercises ?? [];
console.log("ejercicios en dataset:", list.length);

const byName = new Map();
for (const e of list) if (e?.name) byName.set(norm(e.name), e);

function findEntry(candidates) {
  for (const c of candidates) { const e = byName.get(norm(c)); if (e) return e; }
  return null;
}
async function head(url) {
  try { return (await fetch(url, { method: "HEAD" })).ok; } catch { return false; }
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const { rows: exs } = await pool.query(`SELECT id, name, muscle_group FROM exercise ORDER BY muscle_group, name`);

// 1) resolver entry + géneros DISPONIBLES (verificados con HEAD)
const items = [];
const nomatch = [];
for (const ex of exs) {
  const entry = findEntry(EN[ex.name] ?? []);
  if (!entry) { nomatch.push(ex.name); continue; }
  const avail = {};
  for (const g of ["male", "female"]) {
    const u = entry.videos?.[g];
    if (u && (await head(u))) avail[g] = u;
  }
  const keys = Object.keys(avail);
  if (keys.length === 0) { nomatch.push(`${ex.name} (sin video válido)`); continue; }
  items.push({ ex, entry, avail, keys });
}

// 2) asignar género → 50/50 (forzados primero, resto al minoritario)
let male = 0, female = 0;
for (const it of items) if (it.keys.length === 1) { it.gender = it.keys[0]; it.gender === "male" ? male++ : female++; }
const flex = items.filter((it) => it.keys.length === 2).sort((a, b) => a.ex.name.localeCompare(b.ex.name, "es"));
for (const it of flex) { if (male <= female) { it.gender = "male"; male++; } else { it.gender = "female"; female++; } }

// 3) aplicar
const sql = [];
const report = [];
for (const it of items) {
  const url = it.avail[it.gender];
  await pool.query(`UPDATE exercise SET video_url = $1 WHERE id = $2`, [url, it.ex.id]);
  sql.push(`UPDATE exercise SET video_url = '${url}' WHERE name = '${it.ex.name.replace(/'/g, "''")}';`);
  report.push(`${it.gender === "male" ? "♂" : "♀"} ${it.ex.name} → ${it.entry.name}`);
}

fs.writeFileSync("scripts/exercise-videos.sql",
  "-- Videos de ejercicios (free-exercise-db-api). Correr en Supabase SQL editor.\n" + sql.join("\n") + "\n");

console.log(`\n✅ Mapeados: ${items.length}  (♂ ${male} / ♀ ${female})`);
for (const r of report.sort()) console.log("  " + r);
if (nomatch.length) { console.log(`\n❌ Sin match (${nomatch.length}):`); for (const n of nomatch) console.log("  " + n); }
console.log(`\nSQL para prod → scripts/exercise-videos.sql (${sql.length} updates)`);

await pool.end();
