import pool from "./pool.js";

export async function getAllCategories() {
  const { rows } = await pool.query(`
    SELECT *
    FROM categories
    ORDER BY id
  `);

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
    SELECT
      items.*,
      categories.name AS category_name
    FROM items
    LEFT JOIN categories
      ON items.category_id = categories.id
    WHERE items.id = $1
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

export async function deleteItem(id) {
  await pool.query(
    `
    DELETE FROM items
    WHERE id = $1
    `,
    [id],
  );
}

export async function getCategoryById(id) {
  const { rows } = await pool.query(
    `
    SELECT *
    FROM categories
    WHERE id = $1
    `,
    [id],
  );

  return rows[0];
}

export async function updateCategory(id, name) {
  await pool.query(
    `
    UPDATE categories
    SET name = $1
    WHERE id = $2
    `,
    [name, id],
  );
}

export async function countItemsInCategory(categoryId) {
  const { rows } = await pool.query(
    `
    SELECT COUNT(*) AS count
    FROM items
    WHERE category_id = $1
    `,
    [categoryId],
  );

  return rows[0].count;
}

export async function deleteCategory(categoryId) {
  await pool.query(
    `
    DELETE FROM categories
    WHERE id = $1
    `,
    [categoryId],
  );
}
