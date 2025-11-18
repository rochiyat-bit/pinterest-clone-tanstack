import { NextRequest, NextResponse } from 'next/server';
import { mockUsers } from '@/lib/mock-data';

// GET /api/users/[id] - Get user by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const user = mockUsers.find(u => u.id === id);

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json(user);
}
