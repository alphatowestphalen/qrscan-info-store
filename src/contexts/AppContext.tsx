import React, { createContext, useContext, useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import {
  ScanRecord,
  ScanSettings,
  ScanCategory,
  ViewMode,
  SortField,
  SortDirection,
  LoadingState,
} from '@/types/scan';
import {
  fetchAllScans,
  insertScan,
  updateScanInDb,
  deleteScanFromDb,
  deleteMultipleScansFromDb,
  toggleFavoriteInDb,
} from '@/lib/scanService';

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  // View
  currentView: ViewMode;
  setCurrentView: (view: ViewMode) => void;
  // Loading & error
  loadingState: LoadingState;
  dbError: string | null;
  retryLoad: () => void;
  isSaving: boolean;
  // Scans
  scans: ScanRecord[];
  addScan: (rawData: string, category?: ScanCategory, label?: string) => Promise<void>;
  deleteScan: (id: string) => Promise<void>;
  updateScan: (id: string, updates: Partial<ScanRecord>) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  deleteSelected: (ids: string[]) => Promise<void>;
  // Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  categoryFilter: ScanCategory | 'all';
  setCategoryFilter: (c: ScanCategory | 'all') => void;
  sortField: SortField;
  setSortField: (f: SortField) => void;
  sortDirection: SortDirection;
  setSortDirection: (d: SortDirection) => void;
  filteredScans: ScanRecord[];
  // Settings
  settings: ScanSettings;
  updateSettings: (updates: Partial<ScanSettings>) => void;
  // Stats
  stats: {
    total: number;
    today: number;
    thisWeek: number;
    favorites: number;
    byCategory: Record<ScanCategory, number>;
  };
  // Detail modal
  selectedScan: ScanRecord | null;
  setSelectedScan: (scan: ScanRecord | null) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [dbError, setDbError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ScanCategory | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [selectedScan, setSelectedScan] = useState<ScanRecord | null>(null);
  const [settings, setSettings] = useState<ScanSettings>(() => {
    try {
      const saved = localStorage.getItem('scanflow_settings');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      soundEnabled: true,
      autoSave: true,
      vibrationEnabled: true,
      defaultCategory: 'product' as ScanCategory,
      cameraFacing: 'environment' as const,
    };
  });

  const hasFetched = useRef(false);

  // ─── Load scans from database on mount ───
  const loadScans = useCallback(async () => {
    setLoadingState('loading');
    setDbError(null);
    try {
      const data = await fetchAllScans();
      setScans(data);
      setLoadingState('success');
    } catch (err: any) {
      console.error('Failed to load scans:', err);
      setDbError(err.message || 'Impossible de charger les scans');
      setLoadingState('error');
    }
  }, []);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      loadScans();
    }
  }, [loadScans]);

  const retryLoad = useCallback(() => {
    hasFetched.current = false;
    loadScans();
  }, [loadScans]);

  // ─── Persist settings to localStorage ───
  useEffect(() => {
    try {
      localStorage.setItem('scanflow_settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  // ─── Helpers ───
  const detectCategory = (data: string): ScanCategory => {
    if (data.startsWith('http://') || data.startsWith('https://')) return 'url';
    if (data.includes('VCARD') || data.includes('BEGIN:')) return 'contact';
    if (data.startsWith('DOC-') || data.includes('document')) return 'document';
    if (data.startsWith('PRD-') || data.includes('product')) return 'product';
    return 'custom';
  };

  const generateLabel = (data: string, category: ScanCategory): string => {
    switch (category) {
      case 'url':
        try {
          return new URL(data).hostname;
        } catch {
          return 'Lien Web';
        }
      case 'contact': {
        const fnMatch = data.match(/FN:(.+)/);
        return fnMatch ? fnMatch[1].trim() : 'Contact';
      }
      case 'document':
        return `Document ${data.substring(0, 20)}`;
      case 'product':
        return `Produit ${data.substring(0, 20)}`;
      default:
        return data.substring(0, 30);
    }
  };

  const playScanSound = useCallback(() => {
    if (!settings.soundEnabled) return;
    try {
      const audioCtx = new AudioContext();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.frequency.value = 1200;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.1;
      oscillator.start();
      setTimeout(() => {
        oscillator.stop();
        audioCtx.close();
      }, 150);
    } catch {}
  }, [settings.soundEnabled]);

  // ─── CRUD Operations ───

  const addScan = useCallback(
    async (rawData: string, category?: ScanCategory, label?: string) => {
      const cat = category || detectCategory(rawData);
      const lbl = label || generateLabel(rawData, cat);
      setIsSaving(true);
      try {
        const newScan = await insertScan({
          rawData,
          category: cat,
          label: lbl,
          notes: '',
          isFavorite: false,
        });
        setScans((prev) => [newScan, ...prev]);
        playScanSound();
        toast.success('Scan ajouté avec succès', { description: lbl });
      } catch (err: any) {
        console.error('Insert scan failed:', err);
        toast.error('Erreur lors de l\'ajout du scan', {
          description: err.message,
        });
      } finally {
        setIsSaving(false);
      }
    },
    [playScanSound]
  );

  const deleteScan = useCallback(async (id: string) => {
    // Optimistic update
    setScans((prev) => prev.filter((s) => s.id !== id));
    setSelectedScan((prev) => (prev?.id === id ? null : prev));
    try {
      await deleteScanFromDb(id);
      toast.info('Scan supprimé');
    } catch (err: any) {
      console.error('Delete scan failed:', err);
      toast.error('Erreur lors de la suppression', { description: err.message });
      // Reload to restore state
      loadScans();
    }
  }, [loadScans]);

  const updateScan = useCallback(async (id: string, updates: Partial<ScanRecord>) => {
    // Optimistic update
    setScans((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
    setSelectedScan((prev) =>
      prev?.id === id ? { ...prev, ...updates } : prev
    );
    try {
      const updated = await updateScanInDb(id, updates);
      // Replace with server response to ensure consistency
      setScans((prev) => prev.map((s) => (s.id === id ? updated : s)));
      setSelectedScan((prev) => (prev?.id === id ? updated : prev));
      toast.success('Scan mis à jour');
    } catch (err: any) {
      console.error('Update scan failed:', err);
      toast.error('Erreur lors de la mise à jour', { description: err.message });
      loadScans();
    }
  }, [loadScans]);

  const toggleFavorite = useCallback(async (id: string) => {
    const scan = scans.find((s) => s.id === id);
    if (!scan) return;
    // Optimistic update
    const newVal = !scan.isFavorite;
    setScans((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isFavorite: newVal } : s))
    );
    setSelectedScan((prev) =>
      prev?.id === id ? { ...prev, isFavorite: newVal } : prev
    );
    try {
      await toggleFavoriteInDb(id, scan.isFavorite);
    } catch (err: any) {
      console.error('Toggle favorite failed:', err);
      toast.error('Erreur lors de la mise à jour du favori', { description: err.message });
      // Revert
      setScans((prev) =>
        prev.map((s) => (s.id === id ? { ...s, isFavorite: scan.isFavorite } : s))
      );
      setSelectedScan((prev) =>
        prev?.id === id ? { ...prev, isFavorite: scan.isFavorite } : prev
      );
    }
  }, [scans]);

  const deleteSelected = useCallback(async (ids: string[]) => {
    // Optimistic update
    const removedScans = scans.filter((s) => ids.includes(s.id));
    setScans((prev) => prev.filter((s) => !ids.includes(s.id)));
    try {
      await deleteMultipleScansFromDb(ids);
      toast.info(`${ids.length} scan(s) supprimé(s)`);
    } catch (err: any) {
      console.error('Bulk delete failed:', err);
      toast.error('Erreur lors de la suppression', { description: err.message });
      // Restore
      setScans((prev) => [...removedScans, ...prev]);
    }
  }, [scans]);

  const updateSettings = useCallback((updates: Partial<ScanSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
    toast.success('Paramètres mis à jour');
  }, []);

  // ─── Derived data ───

  const filteredScans = useMemo(() => {
    let result = [...scans];

    if (categoryFilter !== 'all') {
      result = result.filter((s) => s.category === categoryFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.label.toLowerCase().includes(q) ||
          s.rawData.toLowerCase().includes(q) ||
          s.notes.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'timestamp':
          cmp = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
          break;
        case 'label':
          cmp = a.label.localeCompare(b.label);
          break;
        case 'category':
          cmp = a.category.localeCompare(b.category);
          break;
      }
      return sortDirection === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [scans, categoryFilter, searchQuery, sortField, sortDirection]);

  const stats = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(todayStart.getTime() - 7 * 86400000);

    const byCategory: Record<ScanCategory, number> = {
      product: 0,
      contact: 0,
      url: 0,
      document: 0,
      custom: 0,
    };

    let today = 0;
    let thisWeek = 0;
    let favorites = 0;

    scans.forEach((s) => {
      const t = new Date(s.timestamp);
      if (t >= todayStart) today++;
      if (t >= weekStart) thisWeek++;
      if (s.isFavorite) favorites++;
      byCategory[s.category]++;
    });

    return {
      total: scans.length,
      today,
      thisWeek,
      favorites,
      byCategory,
    };
  }, [scans]);

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
        currentView,
        setCurrentView,
        loadingState,
        dbError,
        retryLoad,
        isSaving,
        scans,
        addScan,
        deleteScan,
        updateScan,
        toggleFavorite,
        deleteSelected,
        searchQuery,
        setSearchQuery,
        categoryFilter,
        setCategoryFilter,
        sortField,
        setSortField,
        sortDirection,
        setSortDirection,
        filteredScans,
        settings,
        updateSettings,
        stats,
        selectedScan,
        setSelectedScan,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
