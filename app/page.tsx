"use client";

import Link from 'next/link';
import { useState } from 'react';

const summaryCards = [
  { title: 'Total retur', value: '184', subtitle: '+12% minggu ini', tone: 'bg-slate-900 text-white' },
  { title: 'Menunggu review', value: '41', subtitle: 'Perlu tindakan', tone: 'bg-amber-50 text-amber-900 border-amber-200' },
  { title: 'Selesai', value: '128', subtitle: 'Baru diproses', tone: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
  { title: 'Gagal', value: '15', subtitle: 'Butuh pengecekan', tone: 'bg-rose-50 text-rose-900 border-rose-200' },
];

const recentActivities = [
  { id: 1, title: 'Impor file Shopee', description: 'File retur_2026_08.xlsx berhasil diunggah', time: '10 menit lalu', tag: 'Sukses', tone: 'bg-emerald-100 text-emerald-700', detail: '3.214 baris diproses · 2.981 valid · 233 perlu pengecekan' },
  { id: 2, title: 'Status diperbarui', description: '12 resi masuk ke tahap review', time: '45 menit lalu', tag: 'Diproses', tone: 'bg-amber-100 text-amber-700', detail: '12 resi diperbarui · 4 menunggu verifikasi manual' },
  { id: 3, title: 'Laporan dibuat', description: 'Laporan bulanan tersusun dan siap diunduh', time: '1 jam lalu', tag: 'Siap unduh', tone: 'bg-sky-100 text-sky-700', detail: 'Laporan periode Juli 2026 · format Excel siap dibagikan' },
];

const mockReturns = [
  { resi: 'SPX-202608-00123', status: 'Menunggu review', owner: 'Toko A' },
  { resi: 'SPX-202608-00124', status: 'Selesai', owner: 'Toko B' },
  { resi: 'SPX-202608-00125', status: 'Gagal', owner: 'Toko C' },
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [selectedResi, setSelectedResi] = useState<string | null>(null);
  const [selectedActivityId, setSelectedActivityId] = useState<number | null>(null);
  const results = mockReturns.filter((item) => item.resi.toLowerCase().includes(query.toLowerCase()));
  const selectedItem = mockReturns.find((item) => item.resi === selectedResi) ?? null;
  const selectedActivity = recentActivities.find((activity) => activity.id === selectedActivityId) ?? null;

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Sistem Manajemen Retur</p>
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard Retur</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Ringkasan semua retur, status terbaru, dan aktivitas impor tersaji dalam satu layar.
        </p>
      </header>

      <section className="flex flex-wrap gap-3">
        <Link href="/data-retur" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Buka Data Retur
        </Link>
        <Link href="/import-excel" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Buka Import Excel
        </Link>
        <Link href="/scan-resi" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Buka Scan Resi
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <article key={card.title} className={`rounded-2xl border p-5 shadow-sm ${card.tone}`}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium opacity-80">{card.title}</p>
              <span className="rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                Live
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold">{card.value}</p>
            <p className="mt-2 text-sm opacity-80">{card.subtitle}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Pencarian Cepat</h2>
              <p className="text-sm text-slate-500">Cari nomor resi dari halaman utama</p>
            </div>
          </div>

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Masukkan nomor resi"
            className="mt-5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none ring-0"
          />

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            {query ? (
              results.length > 0 ? (
                <ul className="space-y-3">
                  {results.map((item) => (
                    <li
                      key={item.resi}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white p-3 transition hover:border-slate-400"
                      onClick={() => setSelectedResi(item.resi)}
                    >
                      <p className="font-semibold text-slate-800">{item.resi}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.owner}</p>
                      <p className="mt-2 text-sm font-medium text-emerald-700">{item.status}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500">Tidak ada hasil untuk pencarian ini.</p>
              )
            ) : (
              <div>
                <p className="font-medium text-slate-800">Contoh pencarian</p>
                <p className="mt-2">SPX-202608-00123</p>
              </div>
            )}
          </div>

          {selectedItem && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-emerald-900">Detail retur</p>
                  <p className="text-sm text-emerald-700">{selectedItem.resi}</p>
                </div>
                <button
                  onClick={() => setSelectedResi(null)}
                  className="text-sm font-medium text-emerald-700"
                >
                  Tutup
                </button>
              </div>
              <div className="mt-3 grid gap-2 text-sm text-emerald-800 sm:grid-cols-2">
                <div className="rounded-lg bg-white/70 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">Status</p>
                  <p className="mt-1 font-semibold">{selectedItem.status}</p>
                </div>
                <div className="rounded-lg bg-white/70 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">Pemilik</p>
                  <p className="mt-1 font-semibold">{selectedItem.owner}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Aktivitas Terbaru</h2>
              <p className="text-sm text-slate-500">Riwayat impor dan perubahan status paling mutakhir</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              Live
            </span>
          </div>

          <ul className="mt-5 space-y-4">
            {recentActivities.map((activity) => (
              <li
                key={activity.id}
                className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-400"
                onClick={() => setSelectedActivityId(activity.id)}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-800">{activity.title}</p>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${activity.tone}`}>
                    {activity.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{activity.description}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400">{activity.time}</p>
              </li>
            ))}
          </ul>

          {selectedActivity && (
            <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-sky-900">Detail impor</p>
                  <p className="text-sm text-sky-700">{selectedActivity.title}</p>
                </div>
                <button onClick={() => setSelectedActivityId(null)} className="text-sm font-medium text-sky-700">
                  Tutup
                </button>
              </div>
              <p className="mt-3 text-sm text-sky-800">{selectedActivity.detail}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
