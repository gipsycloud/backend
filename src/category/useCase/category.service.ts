import {
    CreateCategoryDto,
    ICategoryRepository,
    UpdateCategoryDto,
} from "../infrastructure/category.IRepository";

export class CategoryService {
    constructor(private repo: ICategoryRepository) {}

    createCategory(dto: CreateCategoryDto) {
        return this.repo.createCategory(dto);
    }

    getAllCategories() {
        return this.repo.getAllCategories();
    }

    async getCategoryById(id: number) {
        const category = await this.repo.getCategoryById(id);
        if (!category) throw new Error(`Category with id ${id} not found`);
        return category;
    }

    updateCategory(id: number, dto: UpdateCategoryDto) {
        return this.repo.updateCategory(id, dto);
    }

    deleteCategory(id: number) {
        return this.repo.deleteCategory(id);
    }
}
