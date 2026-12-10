import postgres from "postgres";

// Hapus query string (mis. "?supa=base-pooler.x") agar tidak ditolak server.
const connectionString = (process.env.POSTGRES_URL || "").split("?")[0];

const g = globalThis;

export const sql =
  g.__wedangSql ??
  postgres(connectionString, {
    ssl: "require",
    prepare: false, // wajib untuk pooler Supabase (transaction mode)
    max: 1,
  });

if (process.env.NODE_ENV !== "production") g.__wedangSql = sql;

export async function ensureTable() {
  await sql`
    create table if not exists products (
      id serial primary key,
      name text not null,
      price integer not null check (price >= 0),
      description text not null default '',
      created_at timestamptz not null default now()
    )
  `;
}
