/**
 * Amplía la biblioteca de ejercicios con VIDEOS REALES del dataset free-exercise-db-api.
 * - Mapea nombres ES → entrada exacta del dataset (usa su video + poster reales).
 * - Género ~50/50 balanceado; verifica cada video (y poster) con HEAD.
 * - Inserta en la DB SOLO si el nombre no existe (idempotente, no toca los 34 actuales).
 * - Escribe scripts/expand-exercise-library.sql (idempotente) para correr en Supabase (prod).
 *
 * Uso (local):
 *   DATABASE_URL="postgresql://postgres:postgres@localhost:5433/gym_fitness" \
 *     node scripts/expand-exercise-library.mjs
 */
import pkg from "pg";
import fs from "node:fs";
const { Pool } = pkg;

const DATA_URL = "https://raw.githubusercontent.com/michael-lemarec/free-exercise-db-api/main/data/exercises.json";

// ─── Biblioteca curada: ES → entrada EXACTA del dataset (en inglés) ──────────
// La dificultad se toma del dataset. El grupo acá manda (reclasificamos algunos).
const NEW = [
  // ── PECHO ──────────────────────────────────────────────────────────────
  { es: "Flexiones de brazos",            en: "Push-Up",                       group: "chest",     desc: "Empuje clásico con el peso del cuerpo; pecho, hombros y tríceps." },
  { es: "Flexiones inclinadas",           en: "Incline Push-Up",               group: "chest",     desc: "Flexiones con las manos elevadas; versión más accesible." },
  { es: "Press inclinado con barra",      en: "Barbell Incline Bench Press",   group: "chest",     desc: "Press en banco inclinado; enfatiza la parte alta del pecho." },
  { es: "Press declinado con barra",      en: "Barbell Decline Bench Press",   group: "chest",     desc: "Press en banco declinado; trabaja la parte baja del pecho." },
  { es: "Pec deck (contractora)",         en: "Pec Deck Fly",                  group: "chest",     desc: "Aperturas en máquina; aislamiento del pectoral." },
  { es: "Cruce de poleas de pie",         en: "Cable Standing Fly",            group: "chest",     desc: "Aperturas en poleas; tensión constante sobre el pecho." },
  { es: "Press de pecho en máquina",      en: "Lever Lying Chest Press",       group: "chest",     desc: "Press horizontal en máquina; seguro para empezar." },
  { es: "Aperturas inclinadas",           en: "Dumbbell Incline Fly",          group: "chest",     desc: "Aperturas en banco inclinado con mancuernas." },

  // ── ESPALDA ────────────────────────────────────────────────────────────
  { es: "Remo con mancuernas",            en: "Dumbbell Bent-Over Row",        group: "back",      desc: "Remo inclinado con mancuernas; dorsal y espalda media." },
  { es: "Remo inclinado con mancuernas",  en: "Dumbbell Incline Row",          group: "back",      desc: "Remo apoyado en banco inclinado; aísla la espalda." },
  { es: "Jalón agarre cerrado",           en: "Cable Close Grip Lat Pulldown", group: "back",      desc: "Jalón al pecho con agarre cerrado; foco en dorsales." },
  { es: "Pullover en polea",              en: "Cable Straight Arm Pulldown",   group: "back",      desc: "Jalón con brazos extendidos; aísla el dorsal ancho." },
  { es: "Remo en T (T-bar)",              en: "Lever T-Bar Row",               group: "back",      desc: "Remo en barra T; mucho grosor en la espalda media." },
  { es: "Remo en polea agarre ancho",     en: "Seated Cable Row (Wide-Grip)",  group: "back",      desc: "Remo sentado en polea con agarre ancho." },
  { es: "Dominadas supinas",              en: "Close Grip Chin-Up",            group: "back",      desc: "Dominadas con agarre supino cerrado; dorsal y bíceps." },
  { es: "Encogimientos con barra",        en: "Barbell Shrug",                 group: "back",      desc: "Encogimientos de hombros; desarrollan los trapecios." },
  { es: "Encogimientos con mancuernas",   en: "Dumbbell Shrug",                group: "back",      desc: "Encogimientos con mancuernas; trapecios." },
  { es: "Hiperextensiones lumbares",      en: "45 Degree Hyperextension",      group: "back",      desc: "Extensiones en banco a 45°; zona lumbar y glúteos." },

  // ── HOMBROS ──────────────────────────────────────────────────────────────
  { es: "Press de hombros con mancuernas sentado", en: "Seated Dumbbell Shoulder Press", group: "shoulders", desc: "Press de hombros sentado; deltoides completo." },
  { es: "Press de hombros en Smith",      en: "Smith Seated Shoulder Press",   group: "shoulders", desc: "Press de hombros guiado en multipower." },
  { es: "Remo al mentón con mancuernas",  en: "Dumbbell Upright Row",          group: "shoulders", desc: "Remo vertical; deltoides lateral y trapecio." },
  { es: "Elevaciones laterales en polea", en: "Cable Lateral Raise",           group: "shoulders", desc: "Elevaciones laterales en polea; tensión constante." },
  { es: "Elevaciones laterales sentado",  en: "Dumbbell Seated Lateral Raise", group: "shoulders", desc: "Elevaciones laterales sentado; aíslan el deltoide lateral." },
  { es: "Pájaros en máquina",             en: "Lever Seated Reverse Fly",      group: "shoulders", desc: "Aperturas posteriores en máquina; deltoide posterior." },
  { es: "Elevaciones frontales con barra", en: "Barbell Front Raise",          group: "shoulders", desc: "Elevaciones frontales con barra; deltoide anterior." },
  { es: "Remo posterior con mancuernas",  en: "Dumbbell Rear Delt Row",        group: "shoulders", desc: "Remo alto para deltoides posteriores." },

  // ── BRAZOS ───────────────────────────────────────────────────────────────
  { es: "Curl de bíceps con mancuernas",  en: "Dumbbell Biceps Curl",          group: "arms",      desc: "Curl básico de bíceps con mancuernas." },
  { es: "Curl con barra Z",               en: "EZ Bar Biceps Curl",            group: "arms",      desc: "Curl con barra Z; más cómodo para las muñecas." },
  { es: "Curl inclinado con mancuernas",  en: "Dumbbell Incline Curl",         group: "arms",      desc: "Curl en banco inclinado; estira el bíceps." },
  { es: "Curl predicador en máquina",     en: "Lever Preacher Curl",           group: "arms",      desc: "Curl predicador; aísla el bíceps." },
  { es: "Curl en polea a una mano",       en: "Cable One Arm Curl",            group: "arms",      desc: "Curl unilateral en polea; tensión continua." },
  { es: "Fondos en banco",                en: "Bench Dips",                    group: "arms",      desc: "Fondos de tríceps apoyado en banco." },
  { es: "Extensión de tríceps sobre la cabeza en polea", en: "Cable Rope Overhead Triceps Extension", group: "arms", desc: "Extensión por encima de la cabeza; cabeza larga del tríceps." },
  { es: "Extensión de tríceps con mancuerna", en: "Dumbbell One-Arm Triceps Extension", group: "arms", desc: "Extensión unilateral sobre la cabeza." },
  { es: "Press cerrado para tríceps",     en: "Barbell Close Grip Bench Press", group: "arms",     desc: "Press de banca con agarre cerrado; foco en tríceps." },
  { es: "Patada de tríceps",              en: "Dumbbell Kickback",             group: "arms",      desc: "Patada de tríceps con mancuerna." },
  { es: "Curl martillo inclinado",        en: "Dumbbell Incline Hammer Curl",  group: "arms",      desc: "Curl martillo en banco inclinado; braquial y antebrazo." },
  { es: "Extensión de tríceps en polea con soga", en: "Cable Rope Triceps Pushdown", group: "arms", desc: "Empuje de tríceps en polea con soga." },

  // ── PIERNAS ──────────────────────────────────────────────────────────────
  { es: "Sentadilla frontal con barra",   en: "Barbell Front Squat",           group: "legs",      desc: "Sentadilla con la barra adelante; mucho cuádriceps." },
  { es: "Sentadilla sumo con mancuerna",  en: "Dumbbell Sumo Squat",           group: "legs",      desc: "Sentadilla con piernas abiertas; glúteos y aductores." },
  { es: "Sentadilla con mancuernas",      en: "Dumbbell Squat",                group: "legs",      desc: "Sentadilla sosteniendo mancuernas." },
  { es: "Zancadas con barra",             en: "Barbell Lunge",                 group: "legs",      desc: "Zancadas con barra; cuádriceps y glúteos." },
  { es: "Sentadilla a una pierna",        en: "Dumbbell Single Leg Squat",     group: "legs",      desc: "Sentadilla unilateral; fuerza y equilibrio." },
  { es: "Peso muerto con mancuernas",     en: "Dumbbell Deadlift",             group: "legs",      desc: "Peso muerto con mancuernas; cadena posterior." },
  { es: "Hack squat en máquina",          en: "Sled Hack Squat",               group: "legs",      desc: "Sentadilla guiada en máquina hack; cuádriceps." },
  { es: "Curl femoral sentado",           en: "Lever Seated Leg Curl",         group: "legs",      desc: "Curl de isquios sentado en máquina." },
  { es: "Elevación de talones de pie",    en: "Dumbbell Standing Calf Raise",  group: "legs",      desc: "Elevación de talones de pie; gemelos." },
  { es: "Elevación de talones sentado",   en: "Lever Seated Calf Raise",       group: "legs",      desc: "Elevación de talones sentado; sóleo." },
  { es: "Abductores en máquina",          en: "Lever Seated Hip Abduction",    group: "legs",      desc: "Apertura de piernas en máquina; glúteo medio." },
  { es: "Aductores en máquina",           en: "Lever Seated Hip Adduction",    group: "legs",      desc: "Cierre de piernas en máquina; aductores." },

  // ── CORE ───────────────────────────────────────────────────────────────
  { es: "Abdominales sit-up",             en: "Sit-Up",                        group: "core",      desc: "Abdominal completo desde el piso." },
  { es: "Crunch invertido",               en: "Reverse Crunch",                group: "core",      desc: "Llevás las rodillas al pecho; abdomen bajo." },
  { es: "Elevación de piernas en el piso", en: "Lying Leg Raise",              group: "core",      desc: "Elevación de piernas acostado; abdomen bajo." },
  { es: "Plancha lateral",                en: "Side Plank",                    group: "core",      desc: "Isometría de costado; oblicuos y estabilidad." },
  { es: "Inclinación lateral con mancuerna", en: "Dumbbell Side Bend",         group: "core",      desc: "Flexión lateral con mancuerna; oblicuos." },
  { es: "Crunch en polea arrodillado",    en: "Cable Kneeling Crunch",         group: "core",      desc: "Crunch en polea de rodillas; con carga." },
  { es: "V-ups",                          en: "V-Up",                          group: "core",      desc: "Subís tronco y piernas a la vez formando una V." },
  { es: "Crunch bicicleta",               en: "45-Degree Bicycle Twisting Crunch", group: "core",  desc: "Crunch con giro tipo bicicleta; oblicuos." },
  { es: "Crunch en máquina",              en: "Lever Seated Crunch",           group: "core",      desc: "Crunch sentado en máquina; con carga." },

  // ── CARDIO ────────────────────────────────────────────────────────────────
  { es: "Trote / Running",                en: "Running",                       group: "cardio",    desc: "Carrera continua; resistencia cardiovascular." },
  { es: "Bicicleta fija",                 en: "Stationary Bike",               group: "cardio",    desc: "Pedaleo en bici fija; bajo impacto." },
  { es: "Elíptico",                       en: "Elliptical Trainer",            group: "cardio",    desc: "Cardio de bajo impacto en elíptico." },
  { es: "Saltos de tijera",               en: "Jumping Jack",                  group: "cardio",    desc: "Jumping jacks; entrada en calor y cardio." },

  // ── CUERPO COMPLETO ────────────────────────────────────────────────────────
  { es: "Burpees",                        en: "Burpee",                        group: "full_body", desc: "Flexión + salto; acondicionamiento de cuerpo entero." },
  { es: "Cargada y press con barra",      en: "Barbell Clean And Press",       group: "full_body", desc: "Movimiento explosivo del piso al press; todo el cuerpo." },
  { es: "Sogas de batida",                en: "Battling Ropes",                group: "full_body", desc: "Ondas con sogas; potencia y resistencia." },
  { es: "Step-up con salto",              en: "Jump Step-Up",                  group: "full_body", desc: "Subida explosiva al cajón; piernas y cardio." },
  { es: "Peso muerto con pesa rusa",      en: "Kettlebell Deadlift",           group: "full_body", desc: "Peso muerto con kettlebell; cadena posterior." },
  { es: "Flexión rotacional",             en: "Rotational Push-Up",            group: "full_body", desc: "Flexión con giro del tronco; pecho y core." },
  { es: "Landmine 180",                   en: "Landmine 180",                  group: "full_body", desc: "Giro de la barra en landmine; core y hombros." },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

async function head(url, timeoutMs = 10000) {
  if (!url) return false;
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), timeoutMs);
  try { const r = await fetch(url, { method: "HEAD", signal: ac.signal }); return r.ok; }
  catch { return false; }
  finally { clearTimeout(t); }
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) { const idx = i++; out[idx] = await fn(items[idx], idx); }
  }));
  return out;
}

const sqlStr = (v) => (v === null || v === undefined) ? "NULL" : `'${String(v).replace(/'/g, "''")}'`;

// ─── Main ─────────────────────────────────────────────────────────────────
console.log("Bajando dataset…");
const raw = await fetch(DATA_URL).then((r) => r.json());
const list = Array.isArray(raw) ? raw : raw.data ?? raw.exercises ?? [];
const byName = new Map();
for (const e of list) if (e?.name) byName.set(norm(e.name), e);
console.log("Ejercicios en dataset:", list.length);

// 1) resolver entry + disponibilidad de video por género (HEAD)
const resolved = await mapLimit(NEW, 8, async (item) => {
  const entry = byName.get(norm(item.en));
  if (!entry) return { item, error: "sin match en dataset" };
  const v = entry.videos ?? {};
  const avail = {};
  for (const g of ["male", "female"]) if (v[g] && (await head(v[g]))) avail[g] = v[g];
  if (!Object.keys(avail).length) return { item, error: "sin video válido" };
  return { item, entry, avail };
});

const ok = resolved.filter((r) => !r.error);
const bad = resolved.filter((r) => r.error);

// 2) asignar género balanceado (único disponible primero, resto alterna al minoritario)
let male = 0, female = 0;
for (const r of ok) { const k = Object.keys(r.avail); if (k.length === 1) { r.gender = k[0]; r.gender === "male" ? male++ : female++; } }
for (const r of ok) {
  if (r.gender) continue;
  r.gender = male <= female ? "male" : "female";
  r.gender === "male" ? male++ : female++;
}

// 3) resolver poster (mismo género; si falla, null)
await mapLimit(ok, 8, async (r) => {
  const poster = r.entry.thumbnails?.[r.gender] ?? null;
  r.poster = (poster && (await head(poster))) ? poster : null;
  r.video = r.avail[r.gender];
  r.difficulty = r.entry.difficulty ?? "intermediate";
});

// 4) aplicar a la DB (idempotente) + juntar SQL para prod
const useSSL = process.env.DATABASE_URL && !/localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL);
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ...(useSSL ? { ssl: { rejectUnauthorized: false } } : {}) });

let inserted = 0, skipped = 0;
const sql = [];
for (const r of ok) {
  const { item, video, poster, difficulty } = r;
  const res = await pool.query(
    `INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)
     SELECT $1, $2, $3::muscle_group, $4, $5, $6
     WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = $1)
     RETURNING id`,
    [item.es, item.desc, item.group, poster, video, difficulty],
  );
  if (res.rowCount > 0) inserted++; else skipped++;
  sql.push(
    `INSERT INTO exercise (name, description, muscle_group, image_url, video_url, difficulty)\n` +
    `SELECT ${sqlStr(item.es)}, ${sqlStr(item.desc)}, ${sqlStr(item.group)}::muscle_group, ${sqlStr(poster)}, ${sqlStr(video)}, ${sqlStr(difficulty)}\n` +
    `WHERE NOT EXISTS (SELECT 1 FROM exercise WHERE name = ${sqlStr(item.es)});`,
  );
}

fs.writeFileSync(
  "scripts/expand-exercise-library.sql",
  "-- Ampliación de la biblioteca (free-exercise-db-api). Idempotente. Correr en Supabase SQL editor.\n" +
    sql.join("\n") + "\n",
);

// 5) reporte
const { rows: [{ n: total }] } = await pool.query("SELECT count(*)::int n FROM exercise");
console.log(`\n✅ Insertados: ${inserted}  ·  ya existían: ${skipped}  ·  género ♂ ${male}/♀ ${female}`);
console.log(`📚 Total en biblioteca ahora: ${total}`);
if (bad.length) { console.log(`\n❌ No resueltos (${bad.length}):`); for (const b of bad) console.log(`  ${b.item.es}  (${b.item.en}) — ${b.error}`); }
console.log(`\nSQL para prod → scripts/expand-exercise-library.sql (${sql.length} inserts idempotentes)`);

await pool.end();
