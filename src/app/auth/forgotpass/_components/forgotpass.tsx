'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import { toast } from "react-toastify";
import { forgotpassSchema, forgotpassSchemaForm } from "@/schema/forgotpass.schema";

export default function ForgotPassword() {

    const form = useForm<forgotpassSchemaForm>({
        resolver: zodResolver(forgotpassSchema),
        defaultValues: {
            email: '', 
        }
    });

  async  function onSubmit(data: forgotpassSchemaForm) {
                const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`, {
            headers: {
                'Content-type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify({ "email": data.email }),
        });
        const payload = await res.json();


        if (res.ok) {
          toast( "we sent you a code to reset your password!");
            window.location.href = '/auth/login';

            // Optionally redirect here
        } else {
            toast(payload.message );
        }
    }

    return (
        <div>
            <h2 className='my-5 title'>
                Register now
            </h2>
            <Form  {...form}>

                <form onSubmit ={form.handleSubmit(onSubmit)}  action="" className="w-2/3 mx-auto">
             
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
                 
                    <Button type="submit" className='bg-main block ml-auto cursor-pointer my-5'>Send code</Button>
                </form>

            </Form>

        </div>
    )
}
