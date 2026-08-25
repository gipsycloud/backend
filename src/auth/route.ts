import express from "express";
import { prisma } from "../database/prisma";
import { validation } from "../middleware/validationMiddleware";
import { userCreateSchema } from "../validation/user";
import { loginSchema } from "../validation/auth";
import { AuthController } from "./controller";
import { UserRepository } from "../user/infrastructure/user.repository";
import { UserService } from "../user/useCase/user.service";

const authController = new AuthController(new UserService(new UserRepository(prisma)));
const authRouter = express.Router();

authRouter.post("/register", validation(userCreateSchema), authController.register);
authRouter.post("/login", validation(loginSchema), authController.login);

export default authRouter;
