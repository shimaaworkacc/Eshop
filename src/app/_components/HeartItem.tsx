'use client'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react'
import { FaHeart } from 'react-icons/fa'
import { FaHeartCircleCheck } from 'react-icons/fa6'
import { toast } from 'react-toastify';
import { addtowishlist } from '../wishlist/_actions/addtowishlist.action';

export default function HeartItem({ id }: { id: string }) {
    const [heart, setHeart] = useState(false)

    const queryClient = useQueryClient();

    const { mutate } = useMutation({

        mutationFn: addtowishlist,
        onSuccess: () => {
            toast.success('successfully added to wishlist');
            changeheart();
            queryClient.invalidateQueries({ queryKey: ['/wishlist'] })
        },
        onError: () => { toast.error('login first') },

    });
    function changeheart() {
        setHeart(!heart);
    }

    return (
        <div className='cursor-pointer' onClick={() => mutate(id)} >

            {heart ? <FaHeart className='text-main' /> : <FaHeartCircleCheck className='text-black' />}
        </div>

    )
}
