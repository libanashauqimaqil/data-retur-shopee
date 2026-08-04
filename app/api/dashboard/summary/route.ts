import { NextResponse } from 'next/server';

const summary = {
  totalReturns: 184,
  waitingReview: 41,
  completed: 128,
  failed: 15,
};

export async function GET() {
  return NextResponse.json(summary);
}
