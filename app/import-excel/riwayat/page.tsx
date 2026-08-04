import Link from 'next/link';

type ImportHistoryItem = {
  id: number;
  fileName: string;
  importedAt: string;
  marketplace: string;
  rows: number;
  validRows: number;
  errorRows: number;
  status: 'Selesai' | 'Diproses' | 'Gagal';
  note: string;
};

const historyItems: ImportHistoryItem[] = [
  {
    id: 1,
    fileName: 'retur_shopee_2026_08.xlsx',
    importedAt: '04 Agu 2026, 09:15',
    marketplace: 'Shopee',
    rows: 3214,
    validRows: 2981,
    errorRows: 233,
    status: 'Selesai',
    note: 'Berhasil diproses dengan 4 kolom otomatis terpetakan.',
  },
  {
    id: 2,
    fileName: 'retur_shopee_2026_07.xlsx',
    importedAt: '31 Jul 2026, 16:40',
    marketplace: 'Shopee',
    rows: 1942,
    validRows: 1820,
    errorRows: 122,
    status: 'Selesai',
    note: 'Pemeriksaan selesai dan siap untuk sinkronisasi.',
  },
  {
    id: 3,
    fileName: 'retur_shopee_2026_06.xlsm',
    importedAt: '28 Jun 2026, 11:05',
    marketplace: 'Shopee',
    rows: 1780,
    validRows: 1612,
    errorRows: 168,
    status: 'Diproses',
    note: 'Masih menunggu validasi akhir sebelum dilanjutkan.',
  },
  {
    id: 4,
    fileName: 'retur_shopee_2026_05.xlsx',
    importedAt: '21 Mei 2026, 08:20',
    marketplace: 'Shopee',
    rows: 1290,
    validRows: 1108,
    errorRows: 182,
    status: 'Gagal',
    note: 'Format file tidak sesuai dengan pola pengecekan sistem.',
  },
];

const stats = [
  { title: 'Total impor', value: '4 file', tone: 'bg-slate-900 text-white' },
  { title: 'Berhasil', value: '3', tone: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
  { title: 'Diproses', value: '1', tone: 'bg-amber-50 text-amber-900 border-amber-200' },
  { title: 'Gagal', value: '1', tone: 'bg-rose-50 text-rose-900 border-rose-200' },
];

export default function ImportHistoryPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Riwayat impor</p>
          <h1 className="text-3xl font-semibold text-slate-900">Jejak file Excel yang pernah diunggah</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Halaman ini menyajikan daftar impor sebelumnya dengan status, jumlah baris, dan hasil pemeriksaan data.
          </p>
        </div>
        <Link
          href="/import-excel"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          Kembali ke impor
        </Link>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.title} className={`rounded-2xl border p-5 shadow-sm ${item.tone}`}>
            <p className="text-sm font-medium opacity-80">{item.title}</p>
            <p className="mt-4 text-3xl font-semibold">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Daftar impor</h2>
            <p className="text-sm text-slate-500">Data tiruan untuk memvisualisasikan riwayat impor yang akan datang</p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">File</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Tanggal</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Marketplace</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Baris</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Valid</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Error</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {historyItems.map((item) => (
                <tr key={item.id}>
                  <td className="px-3 py-3 text-slate-700">
                    <p className="font-semibold text-slate-900">{item.fileName}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{item.importedAt}</td>
                  <td className="px-3 py-3 text-slate-600">{item.marketplace}</td>
                  <td className="px-3 py-3 text-slate-600">{item.rows}</td>
                  <td className="px-3 py-3 text-emerald-700">{item.validRows}</td>
                  <td className="px-3 py-3 text-amber-700">{item.errorRows}</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' : item.status === 'Diproses' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                      {item.status}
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
