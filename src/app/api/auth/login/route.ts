import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Demo authentication
    if (email === 'admin@example.com' && password === 'admin123') {
      const user = {
        id: 'admin-1',
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
      };
      return NextResponse.json({ user }, { status: 200 });
    }

    if (email === 'client@example.com' && password === 'password123') {
      const user = {
        id: 'client-1',
        email: 'client@example.com',
        name: 'Client User',
        role: 'client',
      };
      return NextResponse.json({ user }, { status: 200 });
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
