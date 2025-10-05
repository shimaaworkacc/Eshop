'use server'
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function updateCount({productId, count}:{productId:string, count:number}) {

    const authToken = (await cookies()).get('next-auth.session-token')?.value;
    const token = await decode({ token: authToken, secret: process.env.NEXTAUTH_SECRET! });

    if (!token) {
        return NextResponse.json({ status: 401, error: 'login first' })
    }
    else {
        const res = await fetch(`${process.env.API}/cart/${productId}`, {
            headers: {
                'Content-type': 'application/json',
                token: token.token
            },
            cache: 'no-store',
            method: 'PUT',

            body: JSON.stringify({ productId, count }),
        });
        const payload = await res.json();

        return payload

    }
}