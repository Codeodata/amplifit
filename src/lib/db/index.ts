import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { createDatabaseConnector } from "@aws-amplifygen3/db-js";
import * as schema from "./schema";

type Db = ReturnType<typeof drizzle<typeof schema>>;

// El pool se crea una sola vez al cargar el módulo (top-level await):
// - Backend de Amplify Gen 3 (local run o deploy): conexión vía @aws-amplifygen3/db-js.
//   `pgConfig()` trae host/puerto y un `password` async con token rotatorio por conexión,
//   así que un pool de larga vida es válido. No se usa DATABASE_URL en el código de la app.
// - Fallback DATABASE_URL: desarrollo o tooling fuera de Amplify.
// - Sin ninguno (p.ej. durante `next build`): pool inerte; en build no se ejecutan queries.
async function createPool(): Promise<Pool> {
  if (process.env.AMPLIFY_BACKEND_URL || process.env.AMPLIFY_BACKEND_BRANCH_ARN) {
    const connector = createDatabaseConnector();
    return new Pool(await connector.pgConfig());
  }
  const url = process.env.DATABASE_URL;
  if (url) {
    const isLocal = url.includes("localhost") || url.includes("127.0.0.1");
    return new Pool({
      connectionString: url,
      ssl: isLocal ? undefined : { rejectUnauthorized: false },
      max: 1,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
  }
  // Build sin backend: pool inerte (nunca se consulta en build).
  return new Pool();
}

const pool = await createPool();
const _db = drizzle(pool, { schema });

export function getDb(): Db {
  return _db;
}

export { schema };
