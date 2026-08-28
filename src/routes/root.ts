import express from "express";
import todoRouter from "../todo/route";
import userRouter from "../user/route";
import authRouter from "../auth/route";
import customerRouter from "../customer/route";

const router = express.Router()

router.use("/todo", todoRouter)
router.use("/users", userRouter)
router.use("/auth", authRouter)
router.use("/customers", customerRouter)

export default router
