import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Book from '@/models/Book';
import { bookSchema } from '@/lib/validation';
import { verifyJWT } from '@/lib/jwt';

async function getAuthUser(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  if (!token) return null;
  return await verifyJWT(token);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const decoded = await getAuthUser(request);
    if (!decoded) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ message: 'Book ID is required' }, { status: 400 });
    }

    const body = await request.json();

    // Validate update fields with Zod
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

    // Find the book and verify ownership
    const book = await Book.findById(id);
    if (!book) {
      return NextResponse.json({ message: 'Book not found' }, { status: 404 });
    }

    if (book.userId.toString() !== decoded.userId) {
      return NextResponse.json({ message: 'Forbidden: You do not own this book' }, { status: 403 });
    }

    // Update book fields
    book.title = validation.data.title;
    book.author = validation.data.author;
    book.status = validation.data.status;
    book.tags = validation.data.tags;

    await book.save();

    return NextResponse.json({
      success: true,
      book,
    }, { status: 200 });
  } catch (error: any) {
    console.error(`PUT /api/books/[id] error:`, error);
    return NextResponse.json(
      { message: 'Internal Server Error', error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const decoded = await getAuthUser(request);
    if (!decoded) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ message: 'Book ID is required' }, { status: 400 });
    }

    await dbConnect();

    // Find the book and verify ownership
    const book = await Book.findById(id);
    if (!book) {
      return NextResponse.json({ message: 'Book not found' }, { status: 404 });
    }

    if (book.userId.toString() !== decoded.userId) {
      return NextResponse.json({ message: 'Forbidden: You do not own this book' }, { status: 403 });
    }

    // Delete the book
    await Book.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Book deleted successfully',
    }, { status: 200 });
  } catch (error: any) {
    console.error(`DELETE /api/books/[id] error:`, error);
    return NextResponse.json(
      { message: 'Internal Server Error', error: error.message },
      { status: 500 }
    );
  }
}
