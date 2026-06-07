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

export async function createItem(
  name,
  description,
  price,
  quantity,
  categoryId,
) {
  await pool.query(
    `
    INSERT INTO items
    (name, description, price, quantity, category_id)
    VALUES ($1, $2, $3, $4, $5)
    `,
    [name, description, price, quantity, categoryId],
  );
}

export async function updateItem(
  id,
  name,
  description,
  price,
  quantity,
  categoryId,
) {
  await pool.query(
    `
    UPDATE items
    SET
      name = $1,
      description = $2,
      price = $3,
      quantity = $4,
      category_id = $5
    WHERE id = $6
    `,
    [name, description, price, quantity, categoryId, id],
  );
}
