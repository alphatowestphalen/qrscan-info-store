import { supabase } from '@/lib/supabase';
import { ScanRecord, ScanCategory } from '@/types/scan';

// Database row type (snake_case)
interface ScanRow {
  id: string;
  raw_data: string;
  category: string;
  label: string;
  scanned_at: string;
  notes: string;
  is_favorite: boolean;
  created_at: string;
}

// Map DB row → frontend ScanRecord
function rowToScan(row: ScanRow): ScanRecord {
  return {
    id: row.id,
    rawData: row.raw_data,
    category: row.category as ScanCategory,
    label: row.label,
    timestamp: new Date(row.scanned_at),
    notes: row.notes || '',
    isFavorite: row.is_favorite,
  };
}

// Map frontend ScanRecord → DB insert/update payload
function scanToRow(scan: Partial<ScanRecord> & { rawData?: string }) {
  const row: Record<string, unknown> = {};
  if (scan.rawData !== undefined) row.raw_data = scan.rawData;
  if (scan.category !== undefined) row.category = scan.category;
  if (scan.label !== undefined) row.label = scan.label;
  if (scan.timestamp !== undefined) row.scanned_at = new Date(scan.timestamp).toISOString();
  if (scan.notes !== undefined) row.notes = scan.notes;
  if (scan.isFavorite !== undefined) row.is_favorite = scan.isFavorite;
  return row;
}

export async function fetchAllScans(): Promise<ScanRecord[]> {
  const { data, error } = await supabase
    .from('scans')
    .select('*')
    .order('scanned_at', { ascending: false });

  if (error) throw new Error(`Erreur de chargement: ${error.message}`);
  return (data as ScanRow[]).map(rowToScan);
}

export async function insertScan(scan: {
  rawData: string;
  category: ScanCategory;
  label: string;
  notes?: string;
  isFavorite?: boolean;
}): Promise<ScanRecord> {
  const { data, error } = await supabase
    .from('scans')
    .insert({
      raw_data: scan.rawData,
      category: scan.category,
      label: scan.label,
      notes: scan.notes || '',
      is_favorite: scan.isFavorite || false,
      scanned_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw new Error(`Erreur d'insertion: ${error.message}`);
  return rowToScan(data as ScanRow);
}

export async function updateScanInDb(
  id: string,
  updates: Partial<ScanRecord>
): Promise<ScanRecord> {
  const payload = scanToRow(updates);

  const { data, error } = await supabase
    .from('scans')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(`Erreur de mise à jour: ${error.message}`);
  return rowToScan(data as ScanRow);
}

export async function deleteScanFromDb(id: string): Promise<void> {
  const { error } = await supabase.from('scans').delete().eq('id', id);
  if (error) throw new Error(`Erreur de suppression: ${error.message}`);
}

export async function deleteMultipleScansFromDb(ids: string[]): Promise<void> {
  const { error } = await supabase.from('scans').delete().in('id', ids);
  if (error) throw new Error(`Erreur de suppression multiple: ${error.message}`);
}

export async function toggleFavoriteInDb(
  id: string,
  currentValue: boolean
): Promise<ScanRecord> {
  const { data, error } = await supabase
    .from('scans')
    .update({ is_favorite: !currentValue })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(`Erreur de mise à jour favori: ${error.message}`);
  return rowToScan(data as ScanRow);
}
