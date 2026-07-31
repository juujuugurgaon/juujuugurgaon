import { NextResponse } from 'next/server';
import { db } from '@/lib/firebaseAdmin';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Firestore को 'party_proposals' कलेक्सनमा डाटा सेभ गर्ने
    const docRef = await db.collection('party_proposals').add({
      ...data,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, id: docRef.id });
  } catch (error) {
    console.error('Error saving proposal:', error);
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}