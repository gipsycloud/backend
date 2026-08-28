import { Request, Response } from "express";
import { CustomerService } from "../useCase/customer.service";

export class CustomerController {
    constructor(private customerService: CustomerService) {}

    createCustomer = async (req: Request, res: Response) =>
        res.status(201).json(await this.customerService.createCustomer(req.body));

    getAllCustomers = async (_req: Request, res: Response) =>
        res.status(200).json(await this.customerService.getAllCustomers());

    getCustomerById = async (req: Request, res: Response) =>
        res.status(200).json(await this.customerService.getCustomerById(Number(req.params.id)));

    updateCustomer = async (req: Request, res: Response) =>
        res.status(200).json(await this.customerService.updateCustomer(Number(req.params.id), req.body));

    deleteCustomer = async (req: Request, res: Response) =>
        res.status(200).json(await this.customerService.deleteCustomer(Number(req.params.id)));
}
