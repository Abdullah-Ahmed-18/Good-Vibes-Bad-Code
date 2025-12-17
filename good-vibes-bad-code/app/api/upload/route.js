import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST(request) {
  const formData = await request.formData();
  const file = formData.get('file');

  if (!file) {
    return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const path = join(process.cwd(), 'public/uploads', file.name);
  
  try {
      await writeFile(path, buffer);
      console.log(`Saved file to ${path}`);
      return NextResponse.json({ success: true, url: `/uploads/${file.name}` });
  } catch (error) {
      console.error('Error saving file:', error);
      return NextResponse.json({ success: false, error: 'Failed to save file' }, { status: 500 });
  }
}
