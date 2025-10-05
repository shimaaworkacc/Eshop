'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import { loginSchemaForm, loginSchema } from "@/schema/login.schema";
import { signIn } from "next-auth/react";
import Link from "next/link";


export default function Login() {

    const form = useForm<loginSchemaForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: {

            email: '',
            password: '',

        }
    });
    const firstError = Object.keys(form.formState.errors)[0];

    async function onSubmit(data: loginSchemaForm) {
        const res = await signIn('credentials', {
            email: data.email,
            password: data.password,
            redirect: false,
            callbackUrl: '/'
        });
        if (res?.ok) {
            window.location.href = res?.url || '';
        }
    }

    return (
        <div>
            <h2 className='my-5 title'>
                Login now
            </h2>
            <Form  {...form}>

                <form onSubmit={form.handleSubmit(onSubmit)} action="" className="w-2/3 mx-auto">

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
                                {firstError === 'email' && <FormMessage></FormMessage>}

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
                                {firstError === 'password' && <FormMessage></FormMessage>}

                            </FormItem>
                        )}
                    >

                    </FormField><br />

                    <Button className='bg-main block ml-auto cursor-pointer my-5'>Login</Button>
                </form>

            </Form>
            <p className='text-center my-5'>
                create new account? <Link href="/auth/register" className='text-main'>Register</Link>
            </p>     
             <p className='text-center my-5'>
                forgot password? <Link href="/auth/forgotpass" className='text-main'>Reset it</Link>
            </p>
        </div>
    )
}
