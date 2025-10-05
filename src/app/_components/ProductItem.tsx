// 'use server'
import { ProductInterface } from '@/interfaces/product.interface'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { FaStar } from 'react-icons/fa';
import ProductItemBtn from '../products/_components/Productitembtn';
import HeartItem from './HeartItem';


export default async function ProductItem({ prod }: { prod: ProductInterface }) {
    return (
        <div className='w-full text-sm sm:w-1/2 md:w-1/3 lg:w-1/6 text-center flex justify-between flex-col items-center group px-2 py-5'>
            <Link href={`/products/${prod._id}/${prod.category._id}`}>
                <Image src={prod.imageCover} width={300} height={300} alt={prod.title} className='w-full h-auto' />
                <span className='text-sm text-main'>{prod.category.name}</span>

                <h2 className='text-sm w-40 overflow-ellipsis truncate'>{prod.title}</h2>
                <div className="flex justify-between my-5 items-center">
                    {prod.priceAfterDiscount ?<div> <p className='line-through'>Price: ${prod.price} EGP</p><p> ${prod.priceAfterDiscount} EGP</p></div> : <p>Price: ${prod.price} EGP</p>}
                    <p> {prod.ratingsAverage} <FaStar className="inline rating-color" /></p>
                </div>
            </Link>
            <div className='flex justify-between items-center'>
                <ProductItemBtn id={prod._id} ></ProductItemBtn>
                <HeartItem  id={prod._id}></HeartItem>
            </div>
        </div>
    )
}

