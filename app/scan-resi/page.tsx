"use client";

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

type ScanResult = {
  id: number;
  resi: string;
  status: 'Selesai' | 'Menunggu review' | 'Gagal';
  orderId?: string;
  customer?: string;
};

const mockScanResults: ScanResult[] = [
  { id: 1, resi: 'SPX-202608-00130', status: 'Selesai', orderId: 'ORD-1001', customer: 'Toko A' },
  { id: 2, resi: 'SPX-202608-00131', status: 'Menunggu review', orderId: 'ORD-1002', customer: 'Toko B' },
  { id: 3, resi: 'SPX-202608-00132', status: 'Gagal', orderId: 'ORD-1003', customer: 'Toko C' },
];

const sampleBarcodes = ['SPX-202608-00130', 'SPX-202608-00131', 'SPX-202608-00132', 'SPX-202608-00133'];

type CameraStatus = 'idle' | 'active' | 'unsupported' | 'denied';

export default function ScanResiPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<ScanResult[]>(mockScanResults);
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>('idle');
  const [lastScannedCode, setLastScannedCode] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const summary = useMemo(() => {
    return {
      selesai: results.filter((item) => item.status === 'Selesai').length,
      menungguReview: results.filter((item) => item.status === 'Menunggu review').length,
      gagal: results.filter((item) => item.status === 'Gagal').length,
    };
  }, [results]);

  const startCamera = async () => {
    if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('unsupported');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCameraStatus('active');
    } catch {
      setCameraStatus('denied');
    }
  };

  const handleScan = () => {
    setIsScanning(true);
    window.setTimeout(() => {
      const nextCode = sampleBarcodes[(results.length + 1) % sampleBarcodes.length];
      const nextStatus: ScanResult['status'] = results.length % 3 === 0 ? 'Selesai' : results.length % 3 === 1 ? 'Menunggu review' : 'Gagal';
      const nextOrder = `ORD-${1000 + results.length + 1}`;
      const nextCustomer = `Toko ${String.fromCharCode(65 + (results.length % 4))}`;

      setResults((current) => [
        {
          id: current.length + 1,
          resi: nextCode,
          status: nextStatus,
          orderId: nextOrder,
          customer: nextCustomer,
        },
        ...current,
      ]);
      setLastScannedCode(nextCode);
      setIsScanning(false);
    }, 800);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Scan Resi</p>
          <h1 className="text-3xl font-semibold text-slate-900">Pindai resi langsung dari kamera</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Halaman ini mensimulasikan alur pemindaian kode resi dengan area preview dan ringkasan hasil.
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
              <h2 className="text-lg font-semibold text-slate-900">Area kamera</h2>
              <p className="text-sm text-slate-500">Preview simulasi pemindaian resi secara real-time</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              {isScanning ? 'Memindai...' : cameraStatus === 'active' ? 'Kamera aktif' : cameraStatus === 'denied' ? 'Izin ditolak' : cameraStatus === 'unsupported' ? 'Tidak didukung' : 'Siap'}
            </span>
          </div>

          <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-slate-950 p-6 text-white">
            <div className="flex h-72 items-center justify-center rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
              {cameraStatus === 'active' ? (
                <video ref={videoRef} className="h-full w-full rounded-2xl object-cover" playsInline muted />
              ) : (
                <div className="w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Live scan</p>
                  <div className="mt-4 h-24 rounded-2xl border-2 border-dashed border-white/40" />
                  <p className="mt-4 text-sm text-slate-300">
                    {cameraStatus === 'denied'
                      ? 'Izin kamera tidak tersedia, tetapi Anda tetap bisa memindai contoh data.'
                      : cameraStatus === 'unsupported'
                        ? 'Browser ini tidak mendukung kamera.'
                        : 'Posisikan resi di area fokus untuk memulai pemindaian.'}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startCamera}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Aktifkan kamera
            </button>
            <button
              type="button"
              onClick={handleScan}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              {isScanning ? 'Memproses...' : 'Mulai scan'}
            </button>
            <button
              type="button"
              onClick={() => {
                setResults([]);
                setLastScannedCode(null);
              }}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Bersihkan hasil
            </button>
          </div>

          {lastScannedCode && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
              <p className="font-semibold">Kode terakhir</p>
              <p className="mt-1">{lastScannedCode}</p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Ringkasan scan</h2>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm text-slate-500">Hasil terdeteksi</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{results.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm text-slate-500">Status scan</p>
              <div className="mt-2 space-y-1 text-sm text-slate-700">
                <p>Selesai: {summary.selesai}</p>
                <p>Menunggu review: {summary.menungguReview}</p>
                <p>Gagal: {summary.gagal}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Hasil scan</h2>
            <p className="text-sm text-slate-500">Daftar resi yang berhasil dipindai dari mock kamera</p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Nomor resi</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Order</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Toko</th>
                <th className="px-3 py-2 text-left font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {results.map((row) => (
                <tr key={row.id}>
                  <td className="px-3 py-3 font-semibold text-slate-900">{row.resi}</td>
                  <td className="px-3 py-3 text-slate-600">{row.orderId ?? '-'}</td>
                  <td className="px-3 py-3 text-slate-600">{row.customer ?? '-'}</td>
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
