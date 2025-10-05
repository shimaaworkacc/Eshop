import * as z from "zod";
export const forgotpassSchema = z.object({
    email: z.string().nonempty('this field is required').email('invalid email'),
});

export type forgotpassSchemaForm = z.infer<typeof forgotpassSchema>;