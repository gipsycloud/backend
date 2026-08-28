import { Customer } from "../../generated/prisma/client";

export interface CreateCustomerDto {
    customer_name: string;
    email: string;
    phone: string;
    address: string;
}

export type UpdateCustomerDto = Partial<CreateCustomerDto>;

export interface ICustomerRepository {
    createCustomer(dto: CreateCustomerDto): Promise<Customer>;
    getAllCustomers(): Promise<Customer[]>;
    getCustomerById(id: number): Promise<Customer | null>;
    updateCustomer(id: number, dto: UpdateCustomerDto): Promise<Customer>;
    deleteCustomer(id: number): Promise<Customer>;
}
