import { Pool, PoolConfig } from "pg";

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  "";

const config: PoolConfig = connectionString
  ? {
      connectionString,
      max: 5,
      ssl: connectionString.includes("supabase") || connectionString.includes("neon")
        ? { rejectUnauthorized: false }
        : undefined,
    }
  : {
      host: process.env.PGHOST || "localhost",
      port: Number(process.env.PGPORT || 5432),
      user: process.env.PGUSER || "slotflow",
      password: process.env.PGPASSWORD || "slotflow_secret_change_me",
      database: process.env.PGDATABASE || "slotflow",
      max: 5,
    };

declare global {
  // eslint-disable-next-line no-var
  var __slotflowPool: Pool | undefined;
}

const pool = global.__slotflowPool || new Pool(config);
if (process.env.NODE_ENV !== "production") {
  global.__slotflowPool = pool;
}

export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  if (!connectionString && !process.env.PGHOST) {
    return [];
  }
  try {
    const res = await pool.query(text, params);
    return res.rows as T[];
  } catch (err) {
    console.error("[db] query error", err);
    return [];
  }
}

export async function queryOne<T = any>(text: string, params?: any[]): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}
