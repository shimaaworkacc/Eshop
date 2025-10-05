'use client'
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { addressSchema } from '@/schema/address.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form'
import { checkoutOnline } from '../_actions/checkout.action';

export default function Checkout({cartId}: { cartId: string }) {
    const form = useForm({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            details: '',
            city: '',
            phone: ''
        }


    });
    async function onSubmit(data: addressSchemaForm) {
        const shippingAddress = data;
        const res = await checkoutOnline(cartId, '', shippingAddress);
        if (res?.status==="success"){
            window.location.href=res?.session?.url;
        }
    }
    
    return (
        <>
            <Form {...form}>
                <form action="" onSubmit={form.handleSubmit(onSubmit)} className='w-2/3 mx-auto my-5'>
                    <FormField
                        control={form.control}
                        name="details"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>name</FormLabel>
                                <FormControl>
                                    <Input placeholder="name" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone</FormLabel>
                                <FormControl>
                                    <Input type='tel' placeholder="Phone" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                    <Input placeholder="city" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Submit</Button>


                </form>
            </Form>
        </>
    )
}

export type addressSchemaForm = {
    city: string;
    details: string;
    phone: string;
};