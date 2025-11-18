import { NextRequest, NextResponse } from 'next/server';
import { mockPins } from '@/lib/mock-data';
import { UpdatePinInput } from '@/types';

// GET /api/pins/[id] - Get single pin
export async function GET(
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

  return NextResponse.json(pin);
}

// PUT /api/pins/[id] - Update pin
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const body: UpdatePinInput = await request.json();

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const pinIndex = mockPins.findIndex(p => p.id === id);

    if (pinIndex === -1) {
      return NextResponse.json({ error: 'Pin not found' }, { status: 404 });
    }

    // Update pin
    mockPins[pinIndex] = {
      ...mockPins[pinIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(mockPins[pinIndex]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

// DELETE /api/pins/[id] - Delete pin
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const pinIndex = mockPins.findIndex(p => p.id === id);

  if (pinIndex === -1) {
    return NextResponse.json({ error: 'Pin not found' }, { status: 404 });
  }

  mockPins.splice(pinIndex, 1);

  return NextResponse.json({ message: 'Pin deleted successfully' });
}
