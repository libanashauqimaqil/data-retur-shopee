"use client";

import { ChangeEvent, useId, useState } from 'react';

type UploadFileInputProps = {
  onFileChange: (file: File | null, error: string | null) => void;
  initialFileName?: string;
};

const supportedExtensions = ['.xlsx', '.xls', '.xlsm'];

function validateFile(file: File | null) {
  if (!file) {
    return 'Pilih file Excel terlebih dahulu.';
  }

  const fileName = file.name.toLowerCase();
  const isSupported = supportedExtensions.some((extension) => fileName.endsWith(extension));

  if (!isSupported) {
    return 'Format file tidak didukung. Gunakan .xlsx, .xls, atau .xlsm.';
  }

  return null;
}

export function UploadFileInput({ onFileChange, initialFileName }: UploadFileInputProps) {
  const inputId = useId();
  const [selectedFileName, setSelectedFileName] = useState(initialFileName ?? 'Belum ada file terpilih');
  const [message, setMessage] = useState<string | null>(null);
  const [isValid, setIsValid] = useState(Boolean(initialFileName));

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    const validationError = validateFile(file);

    if (validationError) {
      setSelectedFileName(file?.name ?? 'Belum ada file terpilih');
      setMessage(validationError);
      setIsValid(false);
      onFileChange(file, validationError);
      return;
    }

    setSelectedFileName(file?.name ?? 'Belum ada file terpilih');
    setMessage(`File siap diimpor: ${file?.name ?? 'tanpa nama'}`);
    setIsValid(true);
    onFileChange(file, null);
  };

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
      <label htmlFor={inputId} className="cursor-pointer text-sm font-semibold text-slate-800">
        Pilih file Excel untuk diimpor
      </label>
      <input
        id={inputId}
        type="file"
        accept=".xlsx,.xls,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
        className="mt-4 block w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        onChange={handleChange}
      />
      <p className="mt-3 text-sm text-slate-500">Format yang didukung: .xlsx, .xls, .xlsm</p>
      <p className="mt-3 text-sm font-medium text-slate-700">{selectedFileName}</p>
      {message ? (
        <p className={`mt-3 text-sm ${isValid ? 'text-emerald-700' : 'text-rose-700'}`}>{message}</p>
      ) : null}
    </div>
  );
}
