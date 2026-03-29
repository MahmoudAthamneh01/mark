import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config({ path: join(process.cwd(), "../../.env") });
dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

const useSsl = String(process.env.DATABASE_SSL ?? "false").toLowerCase() === "true";

async function ensureMigrationTable(pool: Pool) {
  await pool.query(`
    create table if not exists schema_migrations (
      id serial primary key,
      version varchar(64) not null unique,
      applied_at timestamptz not null default now()
    )
  `);
}

async function run() {
  const pool = new Pool({
    connectionString: databaseUrl,
    ssl: useSsl ? { rejectUnauthorized: false } : false
  });

  try {
    await ensureMigrationTable(pool);

    const migrationsDir = join(process.cwd(), "migrations");
    const files = (await readdir(migrationsDir))
      .filter((name) => name.endsWith(".sql"))
      .sort((a, b) => a.localeCompare(b));

    for (const fileName of files) {
      const existing = await pool.query<{ version: string }>(
        "select version from schema_migrations where version = $1",
        [fileName]
      );

      if (existing.rowCount && existing.rowCount > 0) {
        continue;
      }

      const sql = await readFile(join(migrationsDir, fileName), "utf8");

      await pool.query("begin");
      try {
        await pool.query(sql);
        await pool.query("insert into schema_migrations(version) values($1)", [fileName]);
        await pool.query("commit");
        console.log(`Applied migration: ${fileName}`);
      } catch (error) {
        await pool.query("rollback");
        throw error;
      }
    }

    console.log("Migration completed.");
  } finally {
    await pool.end();
  }
}

void run();
