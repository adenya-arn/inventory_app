import {
  getAllCategories,
  getItemsByCategory,
  getItemById,
  createCategory,
  createItem,
  updateItem,
  deleteItem,
  getCategoryById,
  updateCategory,
  countItemsInCategory,
  deleteCategory,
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

export async function createItemGet(req, res) {
  const categories = await getAllCategories();

  res.render("itemForm", {
    categories,
  });
}

export async function createItemPost(req, res) {
  const { name, description, price, quantity, category_id } = req.body;

  await createItem(name, description, price, quantity, category_id);

  res.redirect("/");
}

export async function getEditItemForm(req, res) {
  const item = await getItemById(req.params.id);

  res.render("editItem", {
    item,
  });
}

export async function updateItemPost(req, res) {
  const { name, description, price, quantity, category_id } = req.body;

  await updateItem(
    req.params.id,
    name,
    description,
    price,
    quantity,
    category_id,
  );

  res.redirect(`/items/${req.params.id}`);
}

export async function deleteItemPost(req, res) {
  await deleteItem(req.params.id);

  res.redirect("/");
}

export async function getEditCategoryForm(req, res) {
  const category = await getCategoryById(req.params.id);

  res.render("editCategory", {
    category,
  });
}

export async function updateCategoryPost(req, res) {
  const { name } = req.body;

  await updateCategory(req.params.id, name);

  res.redirect("/");
}

export async function deleteCategoryPost(req, res) {
  const categoryId = req.params.id;

  const itemCount = await countItemsInCategory(categoryId);

  if (Number(itemCount) > 0) {
    return res.render("error", {
      message: "Cannot delete category because it still contains items.",
    });
  }

  await deleteCategory(categoryId);

  res.redirect("/");
}
