export type ScanCategory = 'product' | 'contact' | 'url' | 'document' | 'custom';

export interface ScanRecord {
  id: string;
  rawData: string;
  category: ScanCategory;
  label: string;
  timestamp: Date;
  notes: string;
  isFavorite: boolean;
}

export interface ScanSettings {
  soundEnabled: boolean;
  autoSave: boolean;
  vibrationEnabled: boolean;
  defaultCategory: ScanCategory;
  cameraFacing: 'environment' | 'user';
}

export type ViewMode = 'home' | 'scanner' | 'dashboard' | 'settings';

export type SortField = 'timestamp' | 'label' | 'category';
export type SortDirection = 'asc' | 'desc';

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
