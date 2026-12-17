import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

const isProduction = process.env.NODE_ENV === "production";
const database =
    process.env.NODE_ENV === "test"
        ? process.env.POSTGRES_DB_TEST
        : process.env.POSTGRES_DB;

const connectionString =
    `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}
@${process.env.POSTGRES_HOST}:${process.env.POSTGRES_PORT}/${database}`;

const pool = new Pool({
    connectionString: isProduction ? process.env.DATABASE_URL :
        connectionString,
    ssl: isProduction ? { rejectUnauthorized: false } : false,
});

export const query = (text, params) => pool.query(text, params);
export const end = () => pool.end();

