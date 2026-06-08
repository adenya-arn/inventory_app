import { Router } from "express";
import {
  getHomePage,
  getCategoryItems,
  createCategoryGet,
  createCategoryPost,
  createItemGet,
  createItemPost,
  getEditItemForm,
  updateItemPost,
  getItem,
  deleteItemPost,
  getEditCategoryForm,
  updateCategoryPost,
  deleteCategoryPost,
  validateItem,
  validateCategory,
} from "../controllers/inventoryControllers.js";

const indexRouter = Router();

indexRouter.get("/", getHomePage);

indexRouter.get("/categories/new", createCategoryGet);

indexRouter.post("/categories/new", validateCategory, createCategoryPost);

indexRouter.get("/items/new", validateItem, createItemGet);

indexRouter.post("/items/new", createItemPost);

indexRouter.get("/items/:id", getItem);

indexRouter.get("/categories/:id", getCategoryItems);

indexRouter.get("/items/:id/edit", getEditItemForm);

indexRouter.post("/items/:id/edit", validateItem, updateItemPost);

indexRouter.post("/items/:id/delete", deleteItemPost);

indexRouter.get("/categories/:id/edit", getEditCategoryForm);

indexRouter.post("/categories/:id/edit", validateCategory, updateCategoryPost);

indexRouter.post("/categories/:id/delete", deleteCategoryPost);

export default indexRouter;
