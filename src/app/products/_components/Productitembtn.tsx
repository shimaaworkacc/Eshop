'use client'
import { addProduct } from '@/app/cart/_actions/addproduct.action';
import { Button } from '@/components/ui/button'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { toast } from 'react-toastify';

export default function ProductItemBtn({ id }: { id: string }) {
    const queryClient = useQueryClient();

    const { mutate,isPending } = useMutation({

        mutationFn: addProduct,
        onSuccess: () => {
            toast.success('successfully added to cart');
            queryClient.invalidateQueries({ queryKey: ['/cart'] })
        },
        onError: () => { toast.error('login first') },

    });
    return (
        <>
            {isPending ? <div>Loading...</div> : 
            <Button onClick={() => mutate(id)}
                className='cursor-pointer w-5/6 hover:bg-black text-xs p-3 bg-main relative top-10 group-hover:top-0 transition-all duration-300 group-hover:opacity-100 opacity-0'>
                + Add to cart
            </Button>}
        </>
    )
}
