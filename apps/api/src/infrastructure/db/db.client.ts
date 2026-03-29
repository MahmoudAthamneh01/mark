import { Pool, QueryResultRow } from "pg";

export interface DbClient {
  query<T extends QueryResultRow>(sql: string, params?: unknown[]): Promise<T[]>;
  execute(sql: string, params?: unknown[]): Promise<void>;
  ping(): Promise<boolean>;
  close(): Promise<void>;
}

export function createDbClient(databaseUrl: string, ssl: boolean): DbClient {
  const pool = new Pool({
    connectionString: databaseUrl,
    ssl: ssl ? { rejectUnauthorized: false } : false
  });

  return {
    async query<T extends QueryResultRow>(sql: string, params?: unknown[]) {
      const result = await pool.query<T>(sql, params);
      return result.rows;
    },
    async execute(sql: string, params?: unknown[]) {
      await pool.query(sql, params);
    },
    async ping() {
      try {
        await pool.query("select 1");
        return true;
      } catch {
        return false;
      }
    },
    async close() {
      await pool.end();
    }
  };
}
