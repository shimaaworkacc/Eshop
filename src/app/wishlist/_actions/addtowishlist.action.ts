'use server'
import { getTokenAuth } from "@/utilities/getTokeAuth";
// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function addtowishlist(productId: string) {

    // const authToken = (await cookies()).get('next-auth.session-token')?.value;
    // const token = await decode({ token: authToken, secret: process.env.NEXTAUTH_SECRET! });

        const token = await getTokenAuth();
    
    if (!token) {
        return NextResponse.json({ status: 401, error: 'login first' })
    }
    else {
        const res = await fetch(`${process.env.API}/wishlist`, {
            headers: {
                'Content-type': 'application/json',
                token
            },
            cache: 'no-store',
            method: 'POST',

            body: JSON.stringify({ productId }),
        });
        const payload = await res.json();

        return payload

    }
}