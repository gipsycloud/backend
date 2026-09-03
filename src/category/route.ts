import express from "express";
import { requireAuth } from "../auth/authMiddleware";
import { prisma } from "../database/prisma";
import { validation } from "../middleware/validationMiddleware";
import { categoryCreateSchema, categoryUpdateSchema } from "../validation/category";
import { CategoryController } from "./controller/category.controller";
import { CategoryRepository } from "./infrastructure/category.repository";
import { CategoryService } from "./useCase/category.service";

const categoryController = new CategoryController(
    new CategoryService(new CategoryRepository(prisma)),
);
const categoryRouter = express.Router();

categoryRouter.use(requireAuth);
categoryRouter.post("/", validation(categoryCreateSchema), categoryController.createCategory);
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.put("/:id", validation(categoryUpdateSchema), categoryController.updateCategory);
categoryRouter.delete("/:id", categoryController.deleteCategory);

export default categoryRouter;
