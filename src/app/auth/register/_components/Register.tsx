'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import { registerSchemaForm, registerSchema } from "@/schema/register.schema";
import Link from "next/link";
import { toast } from "react-toastify";

export default function Register() {

    const form = useForm<registerSchemaForm>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            rePassword: '',
            phone: '',
        }
    });

  async  function onSubmit(data: registerSchemaForm) {
                const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`, {
            headers: {
                'Content-type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify({ "name": data.name, "email": data.email, "password": data.password, "rePassword": data.rePassword, "phone": data.phone }),
        });
        const payload = await res.json();

        if (res.ok||payload.message==='Account Already Exists') {
          toast(payload.message || "Registration successful!");
            window.location.href = '/auth/login';

            // Optionally redirect here
        } else {
            toast(payload.message || "Registration failed. Please try again.");
        }
        toast('Form submitted:');
    }

    return (
        <div>
            <h2 className='my-5 title'>
                Register now
            </h2>
            <Form  {...form}>

                <form onSubmit ={form.handleSubmit(onSubmit)}  action="" className="w-2/3 mx-auto">
                    <FormField name='name'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className="my-5">
                                <FormLabel >
                                    Name
                                </FormLabel>
                                <FormControl>
                                    <div>
                                        <Input {...field} type='text' />
                                    </div>
                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    >
                    </FormField><br />
                    <FormField name='email'

                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Email
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} type='email' />

                                </FormControl>
                                                                <FormMessage></FormMessage>

                            </FormItem>
                        )}
                    >

                    </FormField><br />
                    <FormField name='password'

                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel >
                                    Password
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} type='password' autoComplete='off' />

                                </FormControl>
                                                                <FormMessage></FormMessage>

                            </FormItem>
                        )}
                    >

                    </FormField><br />
                    <FormField name='rePassword'

                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel >
                                    Re-enter Password
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} type='password' autoComplete='off' />

                                </FormControl>
                                                                <FormMessage></FormMessage>

                            </FormItem>
                        )}
                    >

                    </FormField><br />
                    <FormField name='phone'

                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel >
                                    Phone
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} type='tel' />

                                </FormControl>
                                                                <FormMessage></FormMessage>

                            </FormItem>
                        )}
                    >

                    </FormField><br />

                    <Button type="submit" className='bg-main block ml-auto cursor-pointer my-5'>Register</Button>
                </form>

            </Form>
            <p className='text-center my-5'>
                Already have an account? <Link href="/auth/login" className='text-main'>Login</Link>
            </p>
        </div>
    )
}
