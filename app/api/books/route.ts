import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Book from '@/models/Book';
import { bookSchema } from '@/lib/validation';
import { verifyJWT } from '@/lib/jwt';

// helper to authenticate and get user info
async function getAuthUser(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  if (!token) return null;
  return await verifyJWT(token);
}

export async function GET(request: NextRequest) {
  try {
    const decoded = await getAuthUser(request);
    if (!decoded) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    // Fetch all books for the logged-in user to compute stats and return list
    const allBooks = await Book.find({ userId: decoded.userId }).sort({ createdAt: -1 });

    // Compute stats on the complete list
    const total = allBooks.length;
    const wantToRead = allBooks.filter((b) => b.status === 'Want to Read').length;
    const reading = allBooks.filter((b) => b.status === 'Reading').length;
    const completed = allBooks.filter((b) => b.status === 'Completed').length;

    // Apply query filters
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status');
    const tagFilter = searchParams.get('tag');

    let filteredBooks = allBooks;

    if (statusFilter) {
      filteredBooks = filteredBooks.filter((b) => b.status === statusFilter);
    }

    if (tagFilter) {
      const normalizedTag = tagFilter.toLowerCase().trim();
      filteredBooks = filteredBooks.filter((b) => 
        b.tags && b.tags.some((t: string) => t.toLowerCase().includes(normalizedTag))
      );
    }

    return NextResponse.json({
      success: true,
      books: filteredBooks,
      stats: {
        total,
        wantToRead,
        reading,
        completed,
      },
    }, { status: 200 });
  } catch (error: any) {
    console.error('GET /api/books error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error', error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const decoded = await getAuthUser(request);
    if (!decoded) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Validate body with Zod
    const validation = bookSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { 
          message: 'Validation failed', 
          errors: validation.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }

    await dbConnect();

    // Create the book associated with this user
    const book = await Book.create({
      ...validation.data,
      userId: decoded.userId,
    });

    return NextResponse.json({
      success: true,
      book,
    }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/books error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error', error: error.message },
      { status: 500 }
    );
  }
}
