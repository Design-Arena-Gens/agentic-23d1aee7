import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    // Very basic validation
    if (!data.service || !data.date || !data.time || !data.name || !data.phone || !data.dogName) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    // Simulate booking processing
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
