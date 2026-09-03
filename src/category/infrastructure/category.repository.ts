import { PrismaClient } from "../../generated/prisma/client";
import {
    CreateCategoryDto,
    ICategoryRepository,
    UpdateCategoryDto,
} from "./category.IRepository";

export class CategoryRepository implements ICategoryRepository {
    constructor(private prisma: PrismaClient) {}

    createCategory(dto: CreateCategoryDto) {
        return this.prisma.category.create({ data: dto });
    }

    getAllCategories() {
        return this.prisma.category.findMany();
    }

    getCategoryById(id: number) {
        return this.prisma.category.findUnique({ where: { id } });
    }

    updateCategory(id: number, dto: UpdateCategoryDto) {
        return this.prisma.category.update({ where: { id }, data: dto });
    }

    deleteCategory(id: number) {
        return this.prisma.category.delete({ where: { id } });
    }
}
