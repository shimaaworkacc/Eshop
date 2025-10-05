import React from 'react'
import Checkout from '../_components/Checkout'

export default async function page({params}:{params:Promise<{id:string}>}) {
    const data=await params;
    return (
        <div>
            <Checkout cartId={data?.id}></Checkout>
        </div>
    )
}
