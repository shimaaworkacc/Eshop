import type { NextApiRequest, NextApiResponse } from 'next';
// import { decode } from 'next-auth/jwt';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Get productId from body
  const { productId } = req.body;
  if (!productId) {
    return res.status(400).json({ message: 'Product ID required' });
  }

  // Get token from cookies
  const authToken = req.cookies['next-auth.session-token'];
  if (!authToken) {
    return res.status(401).json({ message: 'Unauthorized, login first' });
  }

  // const token = await decode({ token: authToken, secret: process.env.NEXTAUTH_SECRET! });

  // Forward request to external API
  const apiRes = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      token: authToken,
    },
    body: JSON.stringify({ productId }),
  });
  const payload = await apiRes.json();
  if (!apiRes.ok) {
    return res.status(apiRes.status).json({ message: payload.message || 'Something went wrong' });
  }
  return res.status(200).json(payload);
}
