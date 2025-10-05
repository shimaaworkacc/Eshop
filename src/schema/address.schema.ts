import * as z from "zod";

export const addressSchema = z.object({
    city: z.string(),
    details: z.string(),
    phone: z.string().min(10, 'min 10 characters').max(15, 'max 15 characters'),
});

export type addressSchemaForm = z.infer<typeof addressSchema>;