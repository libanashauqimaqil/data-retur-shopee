"use client";

import Link from 'next/link';
import { useMemo } from 'react';
import { useParams } from 'next/navigation';

type ReturnStatus = 'Menunggu review' | 'Selesai' | 'Gagal' | 'Diproses';

type ReturnDetail = {
  resi: string;
  orderNumber: string;
  customer: string;
  status: ReturnStatus;
  sku: string;
  amount: string;
  updatedAt: string;
  reason: string;
  history: Array<{ label: string; note: string; date: string }>;
};

const mockDetails: Record<string, ReturnDetail> = {
  'SPX-202608-00123': {
    resi: 'SPX-202608-00123',
    orderNumber: 'ORD-1001',
    customer: 'Toko A',
    status: 'Menunggu review',
    sku: 'SKU-1001',
    amount: 'Rp 125.000',
    updatedAt: '04 Agu 2026',
    reason: 'Barang terlambat tiba dan membutuhkan pengecekan manual.',
    history: [
      { label: 'Diterima', note: 'Data retur masuk ke sistem', date: '01 Agu 2026' },
      { label: 'Diproses', note: 'Sistem memvalidasi data dan memetakan status', date: '03 Agu 2026' },
      { label: 'Menunggu review', note: 'Butuh verifikasi manual sebelum finalisasi', date: '04 Agu 2026' },
    ],
  },
  'SPX-202608-00124': {
    resi: 'SPX-202608-00124',
    orderNumber: 'ORD-1002',
    customer: 'Toko B',
    status: 'Selesai',
    sku: 'SKU-1002',
    amount: 'Rp 320.000',
    updatedAt: '03 Agu 2026',
    reason: 'Barang sesuai dan telah selesai diproses.',
    history: [
      { label: 'Diterima', note: 'Data retur masuk ke sistem', date: '01 Agu 2026' },
      { label: 'Selesai', note: 'Proses retur disetujui dan selesai', date: '03 Agu 2026' },
    ],
  },
};

export default function ReturnDetailPage() {
  const params = useParams<{ resi: string }>();
  const resi = params?.resi ?? '';

  const detail = useMemo(() => mockDetails[resi] ?? null, [resi]);

  if (!detail) {
    return (
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Detail retur</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Data tidak ditemukan</h1>
          <p className="mt-2 text-sm text-slate-600">Nomor resi yang dipilih belum tersedia pada data tiruan.</p>
          <Link href="/data-retur" className="mt-5 inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Kembali ke daftar
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Detail retur</p>
          <h1 className="text-3xl font-semibold text-slate-900">{detail.resi}</h1>
          <p className="mt-2 text-sm text-slate-600">Informasi lengkap untuk satu data retur yang dipilih.</p>
        </div>
        <Link href="/data-retur" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Kembali ke daftar
        </Link>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Informasi utama</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
              <span>Nomor pesanan</span>
              <span className="font-semibold text-slate-900">{detail.orderNumber}</span>
            </div>
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
              <span>Toko</span>
              <span className="font-semibold text-slate-900">{detail.customer}</span>
            </div>
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
              <span>SKU</span>
              <span className="font-semibold text-slate-900">{detail.sku}</span>
            </div>
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
              <span>Nilai</span>
              <span className="font-semibold text-slate-900">{detail.amount}</span>
            </div>
            <div className="flex justify-between gap-3 pb-2">
              <span>Status</span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">{detail.status}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Catatan retur</h2>
          <p className="mt-4 text-sm text-slate-600">{detail.reason}</p>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">Status terbaru</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">{detail.status}</p>
            <p className="mt-1 text-sm text-slate-600">Terakhir diperbarui {detail.updatedAt}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Riwayat status</h2>
        <ul className="mt-4 space-y-3">
          {detail.history.map((item) => (
            <li key={`${item.label}-${item.date}`} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.date}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
