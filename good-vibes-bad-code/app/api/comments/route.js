import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Comment from '../../../models/Comment';

export async function GET(request) {
  await dbConnect();
  
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId');

  try {
    const query = productId ? { productId } : {};
    const comments = await Comment.find(query).sort({ createdAt: -1 });
    return NextResponse.json(comments);
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch comments' }, { status: 500 });
  }
}

export async function POST(request) {
  const data = await request.json();
  await dbConnect();

  try {
    await Comment.create({ 
      content: data.content,
      productId: data.productId 
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create comment' }, { status: 400 });
  }
}