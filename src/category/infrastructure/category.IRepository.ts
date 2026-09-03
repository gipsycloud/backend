import { Category } from "../../generated/prisma/client";

export interface CreateCategoryDto {
    category_name: string;
    description?: string;
}

export type UpdateCategoryDto = Partial<CreateCategoryDto>;

export interface ICategoryRepository {
    createCategory(dto: CreateCategoryDto): Promise<Category>;
    getAllCategories(): Promise<Category[]>;
    getCategoryById(id: number): Promise<Category | null>;
    updateCategory(id: number, dto: UpdateCategoryDto): Promise<Category>;
    deleteCategory(id: number): Promise<Category>;
}
