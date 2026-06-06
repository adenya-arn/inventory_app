import { Router } from "express";
import {
  getHomePage,
  getCategoryItems,
  createCategoryGet,
  createCategoryPost,
  createItemGet,
  createItemPost,
} from "../controllers/inventoryControllers.js";

const indexRouter = Router();

indexRouter.get("/", getHomePage);

indexRouter.get("/categories/new", createCategoryGet);

indexRouter.post("/categories/new", createCategoryPost);

indexRouter.get("/items/new", createItemGet);

indexRouter.post("/items/new", createItemPost);

indexRouter.get("/categories/:id", getCategoryItems);

export default indexRouter;
