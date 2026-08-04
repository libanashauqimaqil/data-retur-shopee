"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { UploadFileInput } from '../components/upload-file-input';

type ImportStatus = 'Siap' | 'Memproses' | 'Selesai';

type MappingItem = {
  field: string;
  source: string;
  confidence: 'Tinggi' | 'Sedang' | 'Perlu cek';
  note: string;
};

const mockRows = [
  { resi: 'SPX-202608-00123', toko: 'Toko A', status: 'Menunggu review', sku: 'SKU-1001' },
  { resi: 'SPX-202608-00124', toko: 'Toko B', status: 'Selesai', sku: 'SKU-1002' },
  { resi: 'SPX-202608-00125', toko: 'Toko C', status: 'Gagal', sku: 'SKU-1003' },
];

const defaultMapping: MappingItem[] = [
  { field: 'Nomor Resi', source: 'Data Awal / Resi Keluar', confidence: 'Tinggi', note: 'Cocok dengan header yang mengandung kata resi.' },
  { field: 'Nama Toko', source: 'Nama Toko', confidence: 'Tinggi', note: 'Nama kolom sudah sesuai dengan struktur sistem.' },
  { field: 'Status', source: 'Status Retur', confidence: 'Sedang', note: 'Perlu pengecekan singkat karena ada variasi label.' },
  { field: 'SKU', source: 'SKU Produk', confidence: 'Tinggi', note: 'Pemetaan langsung dari header produk.' },
];

export default function ImportExcelPage() {
  const [status, setStatus] = useState<ImportStatus>('Siap');
  const [selectedFile, setSelectedFile] = useState('retur_shopee_2026_08.xlsx');
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const summaryCards = useMemo(() => [
    { title: 'Baris terdeteksi', value: '3.214', tone: 'bg-slate-900 text-white' },
    { title: 'Header otomatis', value: '28', tone: 'bg-sky-50 text-sky-900 border-sky-200' },
    { title: 'Mapping valid', value: '4/4', tone: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
    { title: 'Perlu pengecekan', value: '233', tone: 'bg-amber-50 text-amber-900 border-amber-200' },
  ], [status]);

  const inspectionSummary = useMemo(() => [
    { title: 'Data valid', value: '2.891', tone: 'text-emerald-700' },
    { title: 'Data perlu review', value: '233', tone: 'text-amber-700' },
    { title: 'Data bermasalah', value: '90', tone: 'text-rose-700' },
  ], []);

  const mappingPreview = useMemo<MappingItem[]>(() => {
    const hasValidFile = Boolean(uploadMessage && !uploadMessage.startsWith('Format file tidak didukung'));
    const fileName = selectedFile.toLowerCase();

    if (!hasValidFile) {
      return defaultMapping;
    }

    return [
      {
        field: 'Nomor Resi',
        source: fileName.includes('shopee') ? 'Data Awal / Resi Keluar' : 'Kolom resi utama',
        confidence: 'Tinggi',
        note: 'Header terdeteksi sesuai pola retur marketplace.',
      },
      {
        field: 'Nama Toko',
        source: 'Nama Toko',
        confidence: 'Tinggi',
        note: 'Pemetaan langsung dari nama header yang sama.',
      },
      {
        field: 'Status',
        source: fileName.includes('shopee') ? 'Status Retur' : 'Status dokumen',
        confidence: 'Sedang',
        note: 'Sistem menyiapkan pengecekan tambahan karena ada varian label.',
      },
      {
        field: 'SKU',
        source: 'SKU Produk',
        confidence: 'Tinggi',
        note: 'Kolom produk ditemukan dan dipetakan otomatis.',
      },
    ];
  }, [selectedFile, uploadMessage]);

  const handleImport = () => {
    if (!uploadMessage || uploadMessage.startsWith('Format file tidak didukung')) {
      setStatus('Siap');
      setSaveMessage('Pilih file yang valid sebelum memulai impor.');
      return;
    }

    setSaveMessage(null);
    setStatus('Memproses');
    window.setTimeout(() => setStatus('Selesai'), 800);
  };

  const handleSaveImport = () => {
    if (!uploadMessage || uploadMessage.startsWith('Format file tidak didukung')) {
      setSaveMessage('Simpan dibatalkan karena belum ada file yang valid.');
      return;
    }

    setStatus('Selesai');
    setSaveMessage(`Impor ${selectedFile} berhasil disimpan ke mock store. Data siap diproses lebih lanjut.`);
  };

  const handleFileChange = (file: File | null, error: string | null) => {
    if (file) {
      setSelectedFile(file.name);
    }

    setUploadMessage(error);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Import Excel</p>
          <h1 className="text-3xl font-semibold text-slate-900">Unggah file retur marketplace</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Halaman ini mensimulasikan proses impor, pemetaan header, dan preview data sebelum disimpan ke sistem.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          Kembali ke dashboard
        </Link>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Upload file</h2>
              <p className="text-sm text-slate-500">Pilih file Excel yang berisi data retur dari marketplace</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              {status}
            </span>
          </div>

          <div className="mt-5">
            <UploadFileInput onFileChange={handleFileChange} initialFileName={selectedFile} />
            <p className="mt-3 text-sm font-semibold text-slate-800">{selectedFile}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleImport}
                className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Mulai impor
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile('retur_shopee_2026_08.xlsx');
                  setUploadMessage(null);
                  setSaveMessage(null);
                }}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Reset file
              </button>
              <button
                type="button"
                onClick={handleSaveImport}
                className="rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                Simpan impor
              </button>
              <Link
                href="/import-excel/riwayat"
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Lihat riwayat impor
              </Link>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">Catatan sistem</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>• Header akan dipetakan otomatis berdasarkan nama kolom.</li>
              <li>• Data akan divalidasi sebelum masuk ke database.</li>
              <li>• Preview data tersedia untuk pemeriksaan sebelum sinkronisasi.</li>
            </ul>
          </div>

          {saveMessage ? (
            <div className={`mt-4 rounded-xl border px-4 py-3 text-sm ${saveMessage.includes('berhasil') ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-700'}`}>
              {saveMessage}
            </div>
          ) : null}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Ringkasan impor</h2>
          <div className="mt-4 grid gap-3">
            {summaryCards.map((card) => (
              <div key={card.title} className={`rounded-xl border p-4 ${card.tone}`}>
                <p className="text-sm font-medium opacity-80">{card.title}</p>
                <p className="mt-2 text-2xl font-semibold">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Preview data</h2>
              <p className="text-sm text-slate-500">Contoh baris hasil parsing untuk pemeriksaan awal</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {inspectionSummary.map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-sm text-slate-500">{item.title}</p>
                <p className={`mt-1 text-xl font-semibold ${item.tone}`}>{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold text-slate-700">Resi</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-700">Toko</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-700">Status</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-700">SKU</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {mockRows.map((row) => (
                  <tr key={row.resi}>
                    <td className="px-3 py-2 text-slate-700">{row.resi}</td>
                    <td className="px-3 py-2 text-slate-700">{row.toko}</td>
                    <td className="px-3 py-2 text-slate-700">{row.status}</td>
                    <td className="px-3 py-2 text-slate-700">{row.sku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Mapping header otomatis</h2>
              <p className="mt-1 text-sm text-slate-500">Pratinjau pemetaan berdasarkan header Excel yang terdeteksi</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${uploadMessage && !uploadMessage.startsWith('Format file tidak didukung') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
              {uploadMessage && !uploadMessage.startsWith('Format file tidak didukung') ? 'Siap diproses' : 'Menunggu file'}
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
            Kolom akan dipetakan otomatis berdasarkan kesamaan nama header dengan struktur sistem, sehingga urutan kolom bisa berbeda.
          </div>

          <ul className="mt-4 space-y-3">
            {mappingPreview.map((item) => {
              const confidenceStyles = {
                Tinggi: 'bg-emerald-100 text-emerald-700',
                Sedang: 'bg-amber-100 text-amber-700',
                'Perlu cek': 'bg-rose-100 text-rose-700',
              };

              return (
                <li key={item.field} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{item.field}</p>
                      <p className="mt-1 text-sm text-slate-600">← {item.source}</p>
                      <p className="mt-2 text-xs text-slate-500">{item.note}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${confidenceStyles[item.confidence]}`}>
                      {item.confidence}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
