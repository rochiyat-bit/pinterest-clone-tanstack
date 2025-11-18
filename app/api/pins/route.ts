import { NextRequest, NextResponse } from 'next/server';
import { getPaginatedPins, mockPins } from '@/lib/mock-data';
import { CreatePinInput } from '@/types';

// GET /api/pins - Get all pins with pagination
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '20');
  const category = searchParams.get('category') || undefined;
  const search = searchParams.get('search') || undefined;

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const result = getPaginatedPins(page, pageSize, category, search);

  return NextResponse.json(result);
}

// POST /api/pins - Create new pin
export async function POST(request: NextRequest) {
  try {
    const body: CreatePinInput = await request.json();

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Validate
    if (!body.title || !body.imageUrl || !body.category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create new pin
    const newPin = {
      id: `pin-${mockPins.length + 1}`,
      title: body.title,
      description: body.description || '',
      imageUrl: body.imageUrl,
      category: body.category,
      userId: '1', // Hardcoded for now (would come from auth)
      likesCount: 0,
      savesCount: 0,
      isLiked: false,
      isSaved: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockPins.unshift(newPin);

    return NextResponse.json(newPin, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
