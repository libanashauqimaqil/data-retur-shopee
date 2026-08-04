import { NextRequest, NextResponse } from 'next/server';
import { parseExcelFileBuffer, isExcelFile } from '@/lib/excel-parser';
import { validateAndNormalizeImport } from '@/lib/import-engine';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string' || !file.name) {
      return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 400 });
    }

    const isValidExcel = await isExcelFile(file.name);
    if (!isValidExcel) {
      return NextResponse.json({ error: 'Format file tidak didukung' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const workbook = await parseExcelFileBuffer(buffer, file.name);
    const validation = validateAndNormalizeImport(workbook);

    return NextResponse.json({
      ok: true,
      fileName: file.name,
      detectedSheetName: workbook.detectedSheetName,
      headerMapping: workbook.headerMapping,
      sheets: workbook.sheets.map((sheet) => ({
        name: sheet.name,
        headers: sheet.headers,
        rowCount: sheet.rows.length,
      })),
      preview: validation.records.slice(0, 10),
      summary: {
        totalRows: validation.records.length,
        validCount: validation.validCount,
        invalidCount: validation.invalidCount,
      },
      issues: validation.issues,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal memproses file Excel' }, { status: 500 });
  }
}
