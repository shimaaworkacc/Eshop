// 'use server'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { FaStar } from 'react-icons/fa';


export default async function CategoryItem({ cat }: { cat: { _id: string; name: string; image: string; } }) {
    return (
        <div className='w-full text-sm sm:w-1/2 md:w-1/3 lg:w-1/6 text-center flex justify-between flex-col items-center group px-2 py-5'>
            <Link href={`/categories/${cat._id}`}>
                <Image src={cat.image} width={300} height={300} alt={cat.name} className='w-full h-auto' />
                <span className='text-sm text-main'>{cat.name}</span>
                <h2 className='text-sm w-40 overflow-ellipsis truncate'>{cat.name}</h2>
                <div className="flex justify-between my-5 items-center">
                    <p> {cat.name} <FaStar className="inline rating-color" /></p>
                </div>
            </Link>
       
        </div>
    )
}

