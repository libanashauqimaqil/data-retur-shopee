"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { cleanResiInput } from '../lib/clean-resi';

type CleaningSummary = {
  totalInput: number;
  cleaned: number;
  duplicates: number;
};

type StatusSummary = {
  selesai: number;
  menungguReview: number;
  gagal: number;
};

type PasteResult = {
  resi: string;
  status: 'Selesai' | 'Menunggu review' | 'Gagal';
};

const initialRows: PasteResult[] = [
  { resi: 'SPX-202608-00123', status: 'Menunggu review' },
  { resi: 'SPX-202608-00124', status: 'Selesai' },
  { resi: 'SPX-202608-00125', status: 'Gagal' },
];

const getStatus = (index: number): PasteResult['status'] => {
  if (index % 3 === 0) {
    return 'Menunggu review';
  }

  if (index % 3 === 1) {
    return 'Selesai';
  }

  return 'Gagal';
};

export default function PasteResiPage() {
  const [rawInput, setRawInput] = useState('SPX-202608-00123\nSPX-202608-00124\nSPX-202608-00125');
  const [results, setResults] = useState<PasteResult[]>(initialRows);

  const processedCount = useMemo(() => cleanResiInput(rawInput).length, [rawInput]);

  const cleaningSummary = useMemo<CleaningSummary>(() => {
    const rows = rawInput
      .split(/\r?\n|[;,\t]/)
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => item.toUpperCase());

    const unique = Array.from(new Set(rows));
    return {
      totalInput: rows.length,
      cleaned: unique.length,
      duplicates: rows.length - unique.length,
    };
  }, [rawInput]);

  const statusSummary = useMemo<StatusSummary>(() => {
    const summary: StatusSummary = {
      selesai: 0,
      menungguReview: 0,
      gagal: 0,
    };

    results.forEach((item) => {
      if (item.status === 'Selesai') {
        summary.selesai += 1;
      } else if (item.status === 'Menunggu review') {
        summary.menungguReview += 1;
      } else {
        summary.gagal += 1;
      }
    });

    return summary;
  }, [results]);

  const handleCheck = () => {
    const rows = cleanResiInput(rawInput);
    const normalized: PasteResult[] = rows.map((resi, index) => ({
      resi,
      status: getStatus(index),
    }));

    setResults(normalized);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Paste Resi</p>
          <h1 className="text-3xl font-semibold text-slate-900">Tempel daftar resi untuk langsung dicek</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Halaman ini mensimulasikan alur paste resi, pembersihan data, dan hasil pengecekan status secara cepat.
          </p>
        </div>
        <Link href="/" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Kembali ke dashboard
        </Link>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Kolom paste</h2>
              <p className="text-sm text-slate-500">Tempel daftar resi, satu baris per nomor</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              {processedCount} baris
            </span>
          </div>

          <textarea
            value={rawInput}
            onChange={(event) => setRawInput(event.target.value)}
            className="mt-5 min-h-48 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            placeholder="Contoh: SPX-202608-00123"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCheck}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Cek status
            </button>
            <button
              type="button"
              onClick={() => {
                setRawInput('');
                setResults([]);
              }}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              Bersihkan
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Ringkasan hasil</h2>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm text-slate-500">Data yang diproses</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{results.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm text-slate-500">Ringkasan pembersihan</p>
              <div className="mt-2 space-y-1 text-sm text-slate-700">
                <p>Total input: {cleaningSummary.totalInput}</p>
                <p>Setelah dibersihkan: {cleaningSummary.cleaned}</p>
                <p>Duplikat dibuang: {cleaningSummary.duplicates}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm text-slate-500">Status retur tiruan</p>
              <div className="mt-2 space-y-1 text-sm text-slate-700">
                <p>Selesai: {statusSummary.selesai}</p>
                <p>Menunggu review: {statusSummary.menungguReview}</p>
                <p>Gagal: {statusSummary.gagal}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Hasil pengecekan</h2>
            <p className="text-sm text-slate-500">Preview status tiap resi yang ditempel</p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Nomor resi</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {results.map((row) => (
                <tr key={row.resi}>
                  <td className="px-3 py-3 font-semibold text-slate-900">{row.resi}</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' : row.status === 'Menunggu review' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
