import { Router } from "express";
import {
  getHomePage,
  getCategoryItems,
  createCategoryGet,
  createCategoryPost,
} from "../controllers/inventoryControllers.js";

const indexRouter = Router();

indexRouter.get("/", getHomePage);

indexRouter.get("/categories/new", createCategoryGet);

indexRouter.post("/categories/new", createCategoryPost);

indexRouter.get("/categories/:id", getCategoryItems);

export default indexRouter;
