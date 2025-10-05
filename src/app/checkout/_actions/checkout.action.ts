'use server'
import { getTokenAuth } from "@/utilities/getTokeAuth";
import { NextResponse } from "next/server";

type shippingAddressType = {
    "details": string,
    "phone": string,
    "city": string
}
export async function checkoutOnline(cartId: string, url = process.env.NEXTAUTH_URL, shippingAddress: shippingAddressType) {
    const token = await getTokenAuth();
    if (!token) {
        return NextResponse.json({ status: 401, error: 'login first' })
    }
    else {
        const res = await fetch(
            `${process.env.API}/orders/checkout-session/${cartId}?url=${url}`, {
            method: 'POST',
            body: JSON.stringify(shippingAddress),

            headers: {
                token,
                'Content-type': 'application/json',
            },
        }
        // 'https://ecommerce.routemisr.com/api/v1/orders/checkout-session/68d81fbff5e2d91619b88642?url=http://localhost:3000'
    
    )
        const data = await res.json();
        return data;
    }
}

