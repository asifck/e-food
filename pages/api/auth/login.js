// pages/api/auth/login.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { generateToken } from '../../../lib/auth';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  console.log('Login attempt for email:', req.body.email);
  if (req.method === 'POST') {
    const { email, password } = req.body;
     console.log('Login attempt for email:', email); 
    // Find the admin user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Check if user exists and password is correct
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = generateToken(user);

    // Set the token in cookies (client-side needs to send token in headers)
    res.setHeader('Set-Cookie', `token=${token}; HttpOnly; Path=/; Max-Age=3600; SameSite=Strict`);


    return res.status(200).json({ message: 'Login successful' });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
