import express from "express";
import todoRouter from "../todo/route";
import userRouter from "../user/route";
import authRouter from "../auth/route";

const router = express.Router()

router.use("/todo", todoRouter)
router.use("/users", userRouter)
router.use("/auth", authRouter)

export default router
