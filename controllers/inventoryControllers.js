import {
  getAllCategories,
  getItemsByCategory,
  getItemById,
  createCategory,
} from "../db/queries.js";

export async function getHomePage(req, res) {
  const categories = await getAllCategories();

  res.render("index", {
    categories,
  });
}

export async function getCategoryItems(req, res) {
  const categoryId = req.params.id;

  const items = await getItemsByCategory(categoryId);

  res.render("category", {
    items,
  });
}

export async function getItem(req, res) {
  const item = await getItemById(req.params.id);

  res.render("item", {
    item,
  });
}

export function createCategoryGet(req, res) {
  res.render("categoryForm");
}

export async function createCategoryPost(req, res) {
  const { name } = req.body;

  await createCategory(name);

  res.redirect("/");
}
