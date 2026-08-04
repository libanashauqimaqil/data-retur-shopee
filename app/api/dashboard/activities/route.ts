import { NextResponse } from 'next/server';

const activities = [
  {
    id: 1,
    title: 'Impor file Shopee',
    description: 'File retur_2026_08.xlsx berhasil diunggah',
    time: '10 menit lalu',
    tag: 'Sukses',
    tone: 'bg-emerald-100 text-emerald-700',
    detail: '3.214 baris diproses · 2.981 valid · 233 perlu pengecekan',
  },
  {
    id: 2,
    title: 'Status diperbarui',
    description: '12 resi masuk ke tahap review',
    time: '45 menit lalu',
    tag: 'Diproses',
    tone: 'bg-amber-100 text-amber-700',
    detail: '12 resi diperbarui · 4 menunggu verifikasi manual',
  },
  {
    id: 3,
    title: 'Laporan dibuat',
    description: 'Laporan bulanan tersusun dan siap diunduh',
    time: '1 jam lalu',
    tag: 'Siap unduh',
    tone: 'bg-sky-100 text-sky-700',
    detail: 'Laporan periode Juli 2026 · format Excel siap dibagikan',
  },
];

export async function GET() {
  return NextResponse.json({ activities, total: activities.length });
}
