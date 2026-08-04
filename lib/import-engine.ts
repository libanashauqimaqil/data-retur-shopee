import { ParsedWorkbook } from './excel-parser';

export type NormalizedReturnRecord = {
  resiNumber: string;
  orderNumber?: string;
  productName?: string;
  sku?: string;
  customer?: string;
  status: string;
  amount?: string;
  reason?: string;
  rawData: Record<string, unknown>;
};

export type ValidationIssue = {
  rowIndex: number;
  message: string;
};

export type ValidatedImportResult = {
  records: NormalizedReturnRecord[];
  issues: ValidationIssue[];
  validCount: number;
  invalidCount: number;
};

function normalizeText(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  return String(value).trim();
}

function normalizeResi(value: unknown): string {
  return normalizeText(value).replace(/\s+/g, '').toUpperCase();
}

function normalizeAmount(value: unknown): string | undefined {
  const text = normalizeText(value);
  if (!text) {
    return undefined;
  }

  return text;
}

export function validateAndNormalizeImport(workbook: ParsedWorkbook): ValidatedImportResult {
  const targetSheet = workbook.sheets.find((sheet) => sheet.name === workbook.detectedSheetName) ?? workbook.sheets[0];
  const mapping = workbook.headerMapping ?? {};

  const records: NormalizedReturnRecord[] = [];
  const issues: ValidationIssue[] = [];

  const rows = targetSheet?.rows ?? [];

  rows.forEach((row, index) => {
    const resiNumber = normalizeResi(row[mapping.resiNumber ?? 'resiNumber'] ?? row.resiNumber ?? row['resi'] ?? row['Nomor Resi']);
    const orderNumber = normalizeText(row[mapping.orderNumber ?? 'orderNumber'] ?? row.orderNumber ?? row['order'] ?? row['Order']);
    const productName = normalizeText(row[mapping.productName ?? 'productName'] ?? row.productName ?? row['product'] ?? row['Produk']);
    const sku = normalizeText(row[mapping.sku ?? 'sku'] ?? row.sku ?? row['SKU']);
    const customer = normalizeText(row[mapping.customer ?? 'customer'] ?? row.customer ?? row['toko'] ?? row['Toko']);
    const status = normalizeText(row[mapping.status ?? 'status'] ?? row.status ?? row['Status']);
    const amount = normalizeAmount(row[mapping.amount ?? 'amount'] ?? row.amount ?? row['nilai'] ?? row['Nilai']);
    const reason = normalizeText(row[mapping.reason ?? 'reason'] ?? row.reason ?? row['alasan'] ?? row['Alasan']);

    const hasRequiredValue = Boolean(resiNumber);
    if (!hasRequiredValue) {
      issues.push({ rowIndex: index + 2, message: 'Kolom resi tidak ditemukan atau kosong' });
      return;
    }

    const normalizedRecord: NormalizedReturnRecord = {
      resiNumber,
      orderNumber: orderNumber || undefined,
      productName: productName || undefined,
      sku: sku || undefined,
      customer: customer || undefined,
      status: status || 'Menunggu review',
      amount: amount || undefined,
      reason: reason || undefined,
      rawData: row,
    };

    records.push(normalizedRecord);
  });

  return {
    records,
    issues,
    validCount: records.length,
    invalidCount: issues.length,
  };
}
