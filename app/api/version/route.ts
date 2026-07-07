import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({
    starter: 'black-grouse-one-website-starter',
    version: '0.1.0',
  });
}
