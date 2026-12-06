import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { UserRole, UserStatus } from '@prisma/client';
import prisma from '@/lib/prisma';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (name.length < 2 || name.length > 80) return NextResponse.json({ error: 'Please enter a name between 2 and 80 characters.' }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    if (password.length < 8 || password.length > 72) return NextResponse.json({ error: 'Password must be between 8 and 72 characters.' }, { status: 400 });

    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) return NextResponse.json({ error: 'An account with this email already exists. Please sign in.' }, { status: 409 });

    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({ data: { name, email, passwordHash, role: UserRole.CUSTOMER, status: UserStatus.ACTIVE } });
      await tx.wallet.create({ data: { userId: user.id, balance: 0, pendingBalance: 0 } });
    });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') return NextResponse.json({ error: 'An account with this email already exists. Please sign in.' }, { status: 409 });
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Unable to create account. Please try again later.' }, { status: 500 });
  }
}