import getSingleProduct from '@/apis/singleproduct.api';
import { ProductInterface } from '@/interfaces/product.interface';
import Image from 'next/image';
import React from 'react'
import ProductItemBtn from '../_components/Productitembtn';
import getProductsInCat from '@/apis/getProductsInCat.api';
import ProductItem from '@/app/_components/ProductItem';

export default async function page({ params }: { params: { id: string } }) {
    const { id } = params;
    const data: ProductInterface = await getSingleProduct(id[0]) as ProductInterface;
    const catProducts: ProductInterface[] = await getProductsInCat(id[1]);

    if (!data || !catProducts) {
        return <div>not found</div>;
    }
    return (
        <div className='p-10 flex flex-wrap flex-col items-center justify-center gap-5 w-full group'>
            <Image src={data.imageCover} alt={data.title} width={200} height={200} className='object-cover' />

            <h1>{data.title}</h1>
            <p className='text-gray-600'>{data.description}</p>
            <p>Price: ${data.price}</p>
            <ProductItemBtn id={data._id} ></ProductItemBtn>

            <h2 className='my-5 text-2xl font-bold text-center text-main'>related products</h2>

            <div className='flex flex-wrap items-center justify-between'>
                {catProducts?.map((prod: ProductInterface) => <ProductItem key={prod._id} prod={prod}></ProductItem>) }
            </div>                 </div>
    )
}
