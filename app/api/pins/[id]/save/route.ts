import { NextRequest, NextResponse } from 'next/server';
import { mockPins, savesStore } from '@/lib/mock-data';

// POST /api/pins/[id]/save - Save or unsave a pin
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

  const saveKey = `user-1:${id}`; // Hardcoded user ID for now

  if (savesStore.has(saveKey)) {
    // Unsave
    savesStore.delete(saveKey);
    pin.savesCount = Math.max(0, pin.savesCount - 1);
    pin.isSaved = false;
  } else {
    // Save
    savesStore.add(saveKey);
    pin.savesCount += 1;
    pin.isSaved = true;
  }

  return NextResponse.json({
    id: pin.id,
    savesCount: pin.savesCount,
    isSaved: pin.isSaved,
  });
}
