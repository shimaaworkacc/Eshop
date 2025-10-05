import * as z from "zod";

export const loginSchema = z.object({
    email: z.string().nonempty('this field is required').email('invalid email'),
    // Password must contain at least one uppercase letter, one lowercase letter, one digit, one special character, and be at least 8 characters long
    password: z.string().nonempty('this field is required').min(6, 'min 6 characters').max(100, 'max 100 characters').regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{6,}$/,
        'Password must contain at least one uppercase letter, one lowercase letter, one digit, one special character, and be at least 6 characters long'
    ),
});

export type loginSchemaForm = z.infer<typeof loginSchema>;