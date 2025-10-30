import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL || "postgresql://user:password@localhost:5432/nextauth_db";

// Create a new pool instance for pg driver
const pool = new Pool({
  connectionString,
});

export const db = drizzle(pool, { schema });