import { Pool } from "pg";

declare global {
  var __cadernetaPgPool: Pool | undefined;
}

export function getPgPool(): Pool {
  if (!globalThis.__cadernetaPgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL ausente.");
    }
    globalThis.__cadernetaPgPool = new Pool({ connectionString });
  }
  return globalThis.__cadernetaPgPool;
}
