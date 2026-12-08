import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db";

// Keep-alive: Supabase (plan free) pausa el proyecto tras ~7 días sin
// actividad. Un cron diario (ver vercel.json) pega acá y corre un SELECT 1
// para que la base nunca quede inactiva y los logins no vuelvan a dar 500.
export async function GET(req: Request) {
  // Vercel manda `Authorization: Bearer <CRON_SECRET>` cuando CRON_SECRET está
  // seteado. Si existe, lo exigimos para que nadie más pueda disparar la ruta.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await getDb().execute(sql`select 1`);
    return NextResponse.json({ ok: true, at: new Date().toISOString() });
  } catch (err) {
    console.error("keepalive: la base no respondió:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
