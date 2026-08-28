import { z } from "zod";

export const customerCreateSchema = z.object({
    customer_name: z.string().min(1, "Customer name is required"),
    email: z.string().email("A valid email is required"),
    phone: z.string().min(1, "Phone is required"),
    address: z.string().min(1, "Address is required"),
});

export const customerUpdateSchema = customerCreateSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field must be provided",
    });
