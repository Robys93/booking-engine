import { NextResponse } from 'next/server';

export async function GET() {
  if (process.env.USE_MOCK === 'true') {
    return NextResponse.json({ status: 'mock', token: 'mock-token-ok' });
  }
  try {
    const res = await fetch(`${process.env.OCTORATE_BASE_URL}/oauth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: process.env.OCTORATE_CLIENT_ID ?? '',
        client_secret: process.env.OCTORATE_CLIENT_SECRET ?? '',
      }),
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    return NextResponse.json({ status: 'ok' });
  } catch (err) {
    return NextResponse.json({ status: 'error', message: String(err) }, { status: 500 });
  }
}
