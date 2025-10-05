import { ProductInterface } from '@/interfaces/product.interface';
import React from 'react'
import ProductItem from './ProductItem';
import getProduct from '@/apis/products.api';

export default async function FeaturedProducts() {
    const data: ProductInterface[] = await getProduct();
  return (
    <div className='flex flex-wrap items-center justify-between'>
        {data.map((prod: ProductInterface) => <ProductItem key={prod._id} prod={prod}></ProductItem>)   
        }
    </div>
  )
}
