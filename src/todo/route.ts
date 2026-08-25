import express from "express";
import { prisma } from "../database/prisma";
import { validation } from "../middleware/validationMiddleware";
import { todoCreateSchema, todoUpdateSchema } from "../validation/todo,create";
import { TodoController } from "./controller/todo.controller";
import { TodoRepository } from "./infrastructure/todo.repository";
import { TodoService } from "./useCase/todo.service";
import { requireAuth } from "../auth/authMiddleware";

const todoRepo = new TodoRepository(prisma);
const todoService = new TodoService(todoRepo);
const todoController = new TodoController(todoService);

const todoRouter = express.Router();

todoRouter.use(requireAuth);

todoRouter.post("/create", validation(todoCreateSchema), todoController.createTodo )
todoRouter.get("/", todoController.getAllTodos)
todoRouter.get("/:id", todoController.getTodoById)
todoRouter.put("/:id", validation(todoUpdateSchema), todoController.updateTodo)
todoRouter.delete("/:id", todoController.deleteTodo)

export default todoRouter;