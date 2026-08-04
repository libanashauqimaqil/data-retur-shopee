import { readFile, readdir, stat } from 'fs/promises';
import path from 'path';
import * as XLSX from 'xlsx';

export type ParsedSheet = {
  name: string;
  headers: string[];
  rows: Array<Record<string, string | number | boolean | null>>;
};

export type ParsedWorkbook = {
  sheets: ParsedSheet[];
  detectedSheetName?: string;
  headerMapping?: Record<string, string>;
};

const EXCEL_EXTENSIONS = new Set(['.xlsx', '.xls', '.xlsm']);

function normalizeHeader(value: unknown): string {
  if (typeof value === 'string') {
    return value.trim().toLowerCase();
  }

  return String(value ?? '').trim().toLowerCase();
}

function inferHeaderMapping(headers: string[]): Record<string, string> {
  const normalizedHeaders = headers.map((header) => normalizeHeader(header));
  const mapping: Record<string, string> = {};

  const headerCandidates: Record<string, string[]> = {
    resiNumber: ['resi', 'nomor resi', 'resi number', 'tracking number', 'awb'],
    orderNumber: ['order', 'nomor order', 'order number', 'orderid'],
    sku: ['sku', 'sku barang', 'item sku'],
    productName: ['produk', 'product', 'nama produk', 'item name'],
    customer: ['toko', 'customer', 'seller', 'merchant'],
    status: ['status', 'status retur'],
    amount: ['amount', 'nilai', 'nominal', 'harga'],
    reason: ['alasan', 'reason', 'keterangan'],
  };

  Object.entries(headerCandidates).forEach(([target, candidates]) => {
    const foundHeader = normalizedHeaders.find((header) => candidates.some((candidate) => header.includes(candidate)));
    if (foundHeader) {
      mapping[target] = headers[normalizedHeaders.indexOf(foundHeader)];
    }
  });

  return mapping;
}

function toCellValue(value: unknown): string | number | boolean | null {
  if (value === undefined || value === null) {
    return null;
  }

  if (typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }

  return String(value);
}

export async function parseExcelFile(filePath: string): Promise<ParsedWorkbook> {
  const absolutePath = path.resolve(filePath);
  const workbook = XLSX.readFile(absolutePath);
  const sheets = workbook.SheetNames.map((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' }) as Array<Record<string, unknown>>;

    const headers = rows.length > 0 ? Object.keys(rows[0]).map((header) => String(header)) : [];
    const normalizedRows = rows.map((row) => {
      const normalizedRow: Record<string, string | number | boolean | null> = {};
      Object.entries(row).forEach(([key, value]) => {
        normalizedRow[key] = toCellValue(value);
      });
      return normalizedRow;
    });

    return {
      name: sheetName,
      headers,
      rows: normalizedRows,
    };
  });

  const detectedSheet = sheets.find((sheet) => sheet.headers.some((header) => header.toLowerCase().includes('resi') || header.toLowerCase().includes('order') || header.toLowerCase().includes('sku')));
  const detectedSheetName = detectedSheet?.name;
  const headerMapping = detectedSheet ? inferHeaderMapping(detectedSheet.headers) : undefined;

  return {
    sheets,
    detectedSheetName,
    headerMapping,
  };
}

export async function parseExcelFileBuffer(buffer: Buffer, fileName: string): Promise<ParsedWorkbook> {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const sheets = workbook.SheetNames.map((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' }) as Array<Record<string, unknown>>;

    const headers = rows.length > 0 ? Object.keys(rows[0]).map((header) => String(header)) : [];
    const normalizedRows = rows.map((row) => {
      const normalizedRow: Record<string, string | number | boolean | null> = {};
      Object.entries(row).forEach(([key, value]) => {
        normalizedRow[key] = toCellValue(value);
      });
      return normalizedRow;
    });

    return {
      name: sheetName,
      headers,
      rows: normalizedRows,
    };
  });

  const detectedSheet = sheets.find((sheet) => sheet.headers.some((header) => header.toLowerCase().includes('resi') || header.toLowerCase().includes('order') || header.toLowerCase().includes('sku')));
  const detectedSheetName = detectedSheet?.name;
  const headerMapping = detectedSheet ? inferHeaderMapping(detectedSheet.headers) : undefined;

  return {
    sheets,
    detectedSheetName,
    headerMapping,
  };
}

export async function isExcelFile(fileName: string): Promise<boolean> {
  const extension = path.extname(fileName).toLowerCase();
  return EXCEL_EXTENSIONS.has(extension);
}

export async function listExcelFiles(directoryPath: string): Promise<string[]> {
  const entries = await readdir(directoryPath);
  const files = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directoryPath, entry);
    const stats = await stat(fullPath);
    if (stats.isDirectory()) {
      return [];
    }

    return (await isExcelFile(entry)) ? [fullPath] : [];
  }));

  return files.flat();
}
