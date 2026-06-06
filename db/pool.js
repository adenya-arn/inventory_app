import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  user: "zoro",
  host: "localhost",
  database: "inventory_db",
  password: "zoro",
  port: 5432,
});

export default pool;
