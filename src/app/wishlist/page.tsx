// import { authOptions } from '@/auth';
// import { getServerSession } from 'next-auth';
import React from 'react'
import Wishlist from './_components/Wishlist'

export default async function page() {
  // const session = await getServerSession(authOptions);
  return (
      <Wishlist />
  )
}

