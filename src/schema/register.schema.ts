import * as z from "zod";
export const registerSchema = z.object({
    name: z.string().nonempty('this field is required').min(2, 'min 2 characters').max(100, 'max 100 characters'),
    email: z.string().nonempty('this field is required').email('invalid email'),
    password: z.string().nonempty('this field is required').min(6, 'min 6 characters').max(100, 'max 100 characters').regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{6,}$/,
        'Password must contain at least one uppercase letter, one lowercase letter, one digit, one special character, and be at least 6 characters long'
    ),    rePassword: z.string().nonempty('this field is required').min(6, 'min 6 characters').max(100, 'max 100 characters'),
    phone: z.string().nonempty('this field is required').min(10, 'min 10 characters').max(15, 'max 15 characters'),
}).refine((data) => data.password === data.rePassword, {
    path: ['rePassword'],
    message: 'Passwords must match',
});

export type registerSchemaForm = z.infer<typeof registerSchema>;