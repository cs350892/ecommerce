import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

const isProduction = process.env.NODE_ENV === "production";
const database =
    process.env.NODE_ENV === "test"
        ? process.env.POSTGRES_DB_TEST
        : process.env.POSTGRES_DB;

const pool = new Pool(
    isProduction
        ? { connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
        : {
              user: process.env.POSTGRES_USER,
              password: process.env.POSTGRES_PASSWORD,
              host: process.env.POSTGRES_HOST,
              port: Number(process.env.POSTGRES_PORT) || 5432,
              database,
          }
);

export const query = (text, params) => pool.query(text, params);
export const end = () => pool.end();

