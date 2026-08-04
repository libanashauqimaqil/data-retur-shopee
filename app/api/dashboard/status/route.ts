import { NextRequest, NextResponse } from 'next/server';

const statusData = [
  { status: 'Menunggu review', count: 41 },
  { status: 'Selesai', count: 128 },
  { status: 'Gagal', count: 15 },
];

export async function GET() {
  return NextResponse.json({ statusSummary: statusData, total: statusData.reduce((sum, item) => sum + item.count, 0) });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const updatedStatus = body?.statusSummary ?? statusData;

  return NextResponse.json({
    statusSummary: updatedStatus,
    total: updatedStatus.reduce((sum: number, item: { count: number }) => sum + item.count, 0),
  });
}
