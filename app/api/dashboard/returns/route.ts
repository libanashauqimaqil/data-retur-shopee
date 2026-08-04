import { NextRequest, NextResponse } from 'next/server';

const mockReturns = [
  {
    resi: 'SPX-202608-00123',
    status: 'Menunggu review',
    owner: 'Toko A',
    product: 'Sepatu Lari',
  },
  {
    resi: 'SPX-202608-00124',
    status: 'Selesai',
    owner: 'Toko B',
    product: 'Tas Travel',
  },
  {
    resi: 'SPX-202608-00125',
    status: 'Gagal',
    owner: 'Toko C',
    product: 'Kabel Charger',
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const resi = searchParams.get('resi')?.toLowerCase() ?? '';

  const results = mockReturns.filter((item) => item.resi.toLowerCase().includes(resi));

  return NextResponse.json({ results, total: results.length });
}
