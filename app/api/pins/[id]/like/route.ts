import { NextRequest, NextResponse } from 'next/server';
import { mockPins, likesStore } from '@/lib/mock-data';

// POST /api/pins/[id]/like - Like or unlike a pin
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const pin = mockPins.find(p => p.id === id);

  if (!pin) {
    return NextResponse.json({ error: 'Pin not found' }, { status: 404 });
  }

  const likeKey = `user-1:${id}`; // Hardcoded user ID for now

  if (likesStore.has(likeKey)) {
    // Unlike
    likesStore.delete(likeKey);
    pin.likesCount = Math.max(0, pin.likesCount - 1);
    pin.isLiked = false;
  } else {
    // Like
    likesStore.add(likeKey);
    pin.likesCount += 1;
    pin.isLiked = true;
  }

  return NextResponse.json({
    id: pin.id,
    likesCount: pin.likesCount,
    isLiked: pin.isLiked,
  });
}
