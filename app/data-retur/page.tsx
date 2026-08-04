"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

type ReturnStatus = 'Menunggu review' | 'Selesai' | 'Gagal' | 'Diproses';

type ReturnRow = {
  resi: string;
  orderNumber: string;
  customer: string;
  status: ReturnStatus;
  sku: string;
  amount: string;
  updatedAt: string;
};

const mockReturnRows: ReturnRow[] = [
  { resi: 'SPX-202608-00123', orderNumber: 'ORD-1001', customer: 'Toko A', status: 'Menunggu review', sku: 'SKU-1001', amount: 'Rp 125.000', updatedAt: '04 Agu 2026' },
  { resi: 'SPX-202608-00124', orderNumber: 'ORD-1002', customer: 'Toko B', status: 'Selesai', sku: 'SKU-1002', amount: 'Rp 320.000', updatedAt: '03 Agu 2026' },
  { resi: 'SPX-202608-00125', orderNumber: 'ORD-1003', customer: 'Toko C', status: 'Gagal', sku: 'SKU-1003', amount: 'Rp 78.500', updatedAt: '02 Agu 2026' },
  { resi: 'SPX-202608-00126', orderNumber: 'ORD-1004', customer: 'Toko D', status: 'Diproses', sku: 'SKU-1004', amount: 'Rp 245.000', updatedAt: '01 Agu 2026' },
];

const statusOptions: Array<ReturnStatus | 'Semua'> = ['Semua', 'Menunggu review', 'Selesai', 'Gagal', 'Diproses'];

export default function DataReturPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReturnStatus | 'Semua'>('Semua');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);
  const [selectedResi, setSelectedResi] = useState<string | null>(null);
  const pageSize = 3;

  const filteredRows = useMemo(() => {
    return mockReturnRows.filter((row) => {
      const matchesQuery = `${row.resi} ${row.orderNumber} ${row.customer}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'Semua' || row.status === statusFilter;
      const rowDate = new Date(row.updatedAt);
      const matchesStartDate = !startDate || rowDate >= new Date(startDate);
      const matchesEndDate = !endDate || rowDate <= new Date(endDate);
      return matchesQuery && matchesStatus && matchesStartDate && matchesEndDate;
    });
  }, [query, statusFilter]);

  const liveResultsLabel = query.trim().length > 0 ? `${filteredRows.length} hasil sesuai pencarian` : `Menampilkan ${filteredRows.length} data`;

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const currentPageRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  const handlePageChange = (nextPage: number) => {
    setPage(Math.min(Math.max(1, nextPage), totalPages));
  };

  const resetFilters = () => {
    setQuery('');
    setStatusFilter('Semua');
    setStartDate('');
    setEndDate('');
    setPage(1);
  };

  const displayRows = currentPageRows.length > 0 ? currentPageRows : filteredRows;
  const selectedRow = mockReturnRows.find((row) => row.resi === selectedResi) ?? null;

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Data Retur</p>
          <h1 className="text-3xl font-semibold text-slate-900">Daftar retur yang tersedia untuk dipantau</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Halaman ini menampilkan data retur dengan pencarian dan filter status untuk memudahkan pengecekan.
          </p>
        </div>
        <Link href="/" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
          Kembali ke dashboard
        </Link>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label className="text-sm font-semibold text-slate-700">Cari resi / order / toko</label>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Masukkan kata kunci"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div>
              <label className="text-sm font-semibold text-slate-700">Status</label>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as ReturnStatus | 'Semua')}
                className="mt-2 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Tanggal mulai</label>
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className="mt-2 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Tanggal akhir</label>
              <input
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="mt-2 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none"
              />
            </div>
            <div className="self-end">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Reset filter
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Nomor resi</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Order</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Toko</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">SKU</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Nilai</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Status</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {displayRows.map((row) => (
                <tr
                  key={row.resi}
                  onClick={() => {
                    setSelectedResi(row.resi);
                    router.push(`/data-retur/${encodeURIComponent(row.resi)}`);
                  }}
                  className={`cursor-pointer transition hover:bg-slate-50 ${selectedResi === row.resi ? 'bg-slate-50' : ''}`}
                >
                  <td className="px-3 py-3 font-semibold text-slate-900">{row.resi}</td>
                  <td className="px-3 py-3 text-slate-600">{row.orderNumber}</td>
                  <td className="px-3 py-3 text-slate-600">{row.customer}</td>
                  <td className="px-3 py-3 text-slate-600">{row.sku}</td>
                  <td className="px-3 py-3 text-slate-600">{row.amount}</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' : row.status === 'Menunggu review' ? 'bg-amber-100 text-amber-700' : row.status === 'Diproses' ? 'bg-sky-100 text-sky-700' : 'bg-rose-100 text-rose-700'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{row.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <span className={`rounded-full px-2.5 py-1 font-semibold ${filteredRows.length > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
            {filteredRows.length > 0 ? `${filteredRows.length} hasil sesuai filter` : 'Tidak ada hasil'}
          </span>
          <p>{query.trim() ? `Kata kunci: ${query}` : 'Semua data ditampilkan'}</p>
        </div>

        {selectedRow ? (
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-sky-900">Detail retur terpilih</p>
                <p className="text-sm text-sky-700">{selectedRow.resi}</p>
              </div>
              <button onClick={() => setSelectedResi(null)} className="text-sm font-medium text-sky-700">
                Tutup
              </button>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-white/70 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Status</p>
                <p className="mt-1 font-semibold text-slate-900">{selectedRow.status}</p>
              </div>
              <div className="rounded-xl bg-white/70 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Pemilik</p>
                <p className="mt-1 font-semibold text-slate-900">{selectedRow.customer}</p>
              </div>
              <div className="rounded-xl bg-white/70 p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-600">Terakhir diperbarui</p>
                <p className="mt-1 font-semibold text-slate-900">{selectedRow.updatedAt}</p>
              </div>
            </div>
          </div>
        ) : null}

        {filteredRows.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            Tidak ada data yang sesuai dengan filter saat ini. Coba ubah kata kunci atau status untuk melihat data lain.
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <p>{liveResultsLabel}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="rounded-full border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Sebelumnya
              </button>
              <span className="rounded-full bg-white px-3 py-1.5 font-semibold text-slate-700">
                Halaman {page} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="rounded-full border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
