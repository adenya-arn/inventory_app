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
} from "../controllers/inventoryControllers.js";

const indexRouter = Router();

indexRouter.get("/", getHomePage);

indexRouter.get("/categories/new", createCategoryGet);

indexRouter.post("/categories/new", createCategoryPost);

indexRouter.get("/items/new", createItemGet);

indexRouter.post("/items/new", createItemPost);

indexRouter.get("/items/:id", getItem);

indexRouter.get("/categories/:id", getCategoryItems);

indexRouter.get("/items/:id/edit", getEditItemForm);

indexRouter.post("/items/:id/edit", updateItemPost);

indexRouter.post("/items/:id/delete", deleteItemPost);

indexRouter.get("/categories/:id/edit", getEditCategoryForm);

indexRouter.post("/categories/:id/edit", updateCategoryPost);

export default indexRouter;
