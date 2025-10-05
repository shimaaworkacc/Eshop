'use server'
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function deleteItemfromwishlist(productId: string) {

    const authToken = (await cookies()).get('next-auth.session-token')?.value;
    const token = await decode({ token: authToken, secret: process.env.NEXTAUTH_SECRET! });

    if (!token) {
        return NextResponse.json({ status: 401, error: 'error' })
    }
    else {
        const res = await fetch(`${process.env.API}/wishlist/${productId}`, {
            headers: {
                'Content-type': 'application/json',
                token: token.token
            },
            cache: 'no-store',
            method: 'DELETE',

        });
        const payload = await res.json();

        return payload

    }
}