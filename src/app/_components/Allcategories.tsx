import React from 'react'
import getCategories from '@/apis/allCats';
import CategoryItem from './catItem';

export default async function AllCategories() {
    const data = await getCategories();
  return (
    <div className='flex flex-wrap items-center justify-between'>
        {data.map((cat: { _id: string; name: string; image: string; }) => <CategoryItem key={cat._id} cat={cat}></CategoryItem>)}
    </div>
  )
}
