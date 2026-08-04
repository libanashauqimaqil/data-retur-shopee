import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">404</p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm text-slate-600">
          Halaman yang Anda cari tidak tersedia. Kembali ke dashboard untuk melanjutkan.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Kembali ke dashboard
        </Link>
      </div>
    </main>
  );
}
