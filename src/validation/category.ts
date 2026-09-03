import { z } from "zod";

export const categoryCreateSchema = z.object({
    category_name: z.string().min(1, "Category name is required").max(50),
    description: z.string().optional(),
});

export const categoryUpdateSchema = categoryCreateSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field must be provided",
    });
