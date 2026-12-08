import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  user: "a1111",
  host: "localhost",
  database: "figureboard",
  port: 5432,
});
