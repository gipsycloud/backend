import { Request, Response } from "express";
import { CategoryService } from "../useCase/category.service";

export class CategoryController {
    constructor(private categoryService: CategoryService) {}

    createCategory = async (req: Request, res: Response) =>
        res.status(201).json(await this.categoryService.createCategory(req.body));

    getAllCategories = async (_req: Request, res: Response) =>
        res.status(200).json(await this.categoryService.getAllCategories());

    getCategoryById = async (req: Request, res: Response) =>
        res.status(200).json(await this.categoryService.getCategoryById(Number(req.params.id)));

    updateCategory = async (req: Request, res: Response) =>
        res.status(200).json(await this.categoryService.updateCategory(Number(req.params.id), req.body));

    deleteCategory = async (req: Request, res: Response) =>
        res.status(200).json(await this.categoryService.deleteCategory(Number(req.params.id)));
}
