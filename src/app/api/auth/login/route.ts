import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import { signToken, UserPayload } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  console.log('Login attempt:', username, password);

  const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
  const user = result.rows[0];

  console.log('User found:', user ? 'yes' : 'no');

  if (user) {
    const match = await bcrypt.compare(password, user.password);
    console.log('Password match:', match);
  }

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const payload: UserPayload = { id: user.id, username: user.username, role: user.role };
  const token = signToken(payload);

  const res = NextResponse.json({ user: payload });
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return res;
}