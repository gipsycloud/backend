import express from "express";
import { requireAuth } from "../auth/authMiddleware";
import { prisma } from "../database/prisma";
import { validation } from "../middleware/validationMiddleware";
import { CustomerController } from "./controller/customer.controller";
import { CustomerRepository } from "./infrastructure/customer.repository";
import { CustomerService } from "./useCase/customer.service";
import { customerCreateSchema, customerUpdateSchema } from "../validation/customer";

const customerController = new CustomerController(
    new CustomerService(new CustomerRepository(prisma)),
);
const customerRouter = express.Router();

customerRouter.use(requireAuth);
customerRouter.post("/", validation(customerCreateSchema), customerController.createCustomer);
customerRouter.get("/", customerController.getAllCustomers);
customerRouter.get("/:id", customerController.getCustomerById);
customerRouter.put("/:id", validation(customerUpdateSchema), customerController.updateCustomer);
customerRouter.delete("/:id", customerController.deleteCustomer);

export default customerRouter;
