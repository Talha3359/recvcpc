import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { createToken, setSession } from '@/lib/auth';

// Hardcoded admin credentials - stored server-side only, never exposed to client
// Credentials loaded from environment variables
const ADMIN_CREDENTIALS = {
  email: process.env.ADMIN_EMAIL || 'admin@recvcpc.com',
  password: process.env.ADMIN_PASSWORD || '@Abc123456',
  id: 'admin-001',
};

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Verify against environment credentials
    if (email !== ADMIN_CREDENTIALS.email || password !== ADMIN_CREDENTIALS.password) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Create admin session token
    const token = await createToken(ADMIN_CREDENTIALS.id, ADMIN_CREDENTIALS.email, 'admin');
    await setSession(token);

    return NextResponse.json(
      {
        message: 'Admin login successful',
        admin: { id: ADMIN_CREDENTIALS.id, email: ADMIN_CREDENTIALS.email }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
