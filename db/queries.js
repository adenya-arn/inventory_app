import pool from "./pool.js";

export async function getAllCategories() {
  const { rows } = await pool.query("SELECT * FROM categories");

  return rows;
}

export async function getItemsByCategory(categoryId) {
  const { rows } = await pool.query(
    `
    SELECT *
    FROM items
    WHERE category_id = $1
    `,
    [categoryId],
  );

  return rows;
}

export async function getItemById(id) {
  const { rows } = await pool.query(
    `
    SELECT *
    FROM items
    WHERE id = $1
    `,
    [id],
  );

  return rows[0];
}

export async function createCategory(name) {
  await pool.query(
    `
    INSERT INTO categories (name)
    VALUES ($1)
    `,
    [name],
  );
}
