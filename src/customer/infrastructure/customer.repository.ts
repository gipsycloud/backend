import { PrismaClient } from "../../generated/prisma/client";
import {
    CreateCustomerDto,
    ICustomerRepository,
    UpdateCustomerDto,
} from "./customer.IRepository";

export class CustomerRepository implements ICustomerRepository {
    constructor(private prisma: PrismaClient) {}

    createCustomer(dto: CreateCustomerDto) {
        return this.prisma.customer.create({ data: dto });
    }

    getAllCustomers() {
        return this.prisma.customer.findMany();
    }

    getCustomerById(id: number) {
        return this.prisma.customer.findUnique({ where: { id } });
    }

    updateCustomer(id: number, dto: UpdateCustomerDto) {
        return this.prisma.customer.update({ where: { id }, data: dto });
    }

    deleteCustomer(id: number) {
        return this.prisma.customer.delete({ where: { id } });
    }
}
