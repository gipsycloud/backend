import {
    CreateCustomerDto,
    ICustomerRepository,
    UpdateCustomerDto,
} from "../infrastructure/customer.IRepository";

export class CustomerService {
    constructor(private repo: ICustomerRepository) {}

    createCustomer(dto: CreateCustomerDto) {
        return this.repo.createCustomer(dto);
    }

    getAllCustomers() {
        return this.repo.getAllCustomers();
    }

    async getCustomerById(id: number) {
        const customer = await this.repo.getCustomerById(id);
        if (!customer) throw new Error(`Customer with id ${id} not found`);
        return customer;
    }

    updateCustomer(id: number, dto: UpdateCustomerDto) {
        return this.repo.updateCustomer(id, dto);
    }

    deleteCustomer(id: number) {
        return this.repo.deleteCustomer(id);
    }
}
