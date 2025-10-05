import React from 'react'
import FeaturedProducts from '../_components/FeaturedProducts'

export default function products() {
  return (
    <div className='flex flex-col items-center justify-center mx-auto'>
      <div className='title'>
        <h1>Featured Products</h1>
        </div>
      <FeaturedProducts>
      </FeaturedProducts>
    </div>
  )
}
