import React, { useState, useMemo } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { ScanCategory, SortField } from '@/types/scan';
import { format } from 'date-fns';

import StatsPanel from './StatsPanel';
import {
  Search,
  Filter,
  Download,
  Trash2,
  Star,
  ChevronUp,
  ChevronDown,
  Package,
  User,
  Globe,
  FileText,
  Tag,
  Eye,
  CheckSquare,
  Square,
  ArrowUpDown,
  X,
  ScanLine,
} from 'lucide-react';


const categoryConfig: Record<ScanCategory, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  product: { label: 'Produit', icon: <Package className="w-3.5 h-3.5" />, color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  contact: { label: 'Contact', icon: <User className="w-3.5 h-3.5" />, color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  url: { label: 'URL', icon: <Globe className="w-3.5 h-3.5" />, color: 'text-violet-700', bg: 'bg-violet-50 border-violet-200' },
  document: { label: 'Document', icon: <FileText className="w-3.5 h-3.5" />, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  custom: { label: 'Personnalisé', icon: <Tag className="w-3.5 h-3.5" />, color: 'text-slate-700', bg: 'bg-slate-50 border-slate-200' },
};

const DashboardView: React.FC = () => {
  const {
    filteredScans,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    sortField,
    setSortField,
    sortDirection,
    setSortDirection,
    deleteScan,
    deleteSelected,
    toggleFavorite,
    setSelectedScan,
    setCurrentView,
  } = useAppContext();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(filteredScans.length / itemsPerPage);
  const paginatedScans = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredScans.slice(start, start + itemsPerPage);
  }, [filteredScans, currentPage]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === paginatedScans.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedScans.map((s) => s.id)));
    }
  };

  const handleDeleteSelected = () => {
    deleteSelected(Array.from(selectedIds));
    setSelectedIds(new Set());
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleExportCSV = () => {
    const headers = ['Libellé', 'Catégorie', 'Données', 'Date', 'Notes', 'Favori'];
    const rows = filteredScans.map((s) => [
      s.label,
      categoryConfig[s.category].label,
      `"${s.rawData.replace(/"/g, '""')}"`,
      format(new Date(s.timestamp), 'dd/MM/yyyy HH:mm'),
      `"${s.notes.replace(/"/g, '""')}"`,
      s.isFavorite ? 'Oui' : 'Non',
    ]);

    const csv = [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scanflow_export_${format(new Date(), 'yyyy-MM-dd_HHmm')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    import('sonner').then(({ toast }) => toast.success('Export CSV téléchargé !'));
  };

  const SortIcon: React.FC<{ field: SortField }> = ({ field }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3.5 h-3.5 text-slate-300" />;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-3.5 h-3.5 text-blue-600" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 text-blue-600" />
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tableau de Bord</h1>
          <p className="text-slate-500 mt-1">Gérez et analysez tous vos scans</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Exporter CSV
          </button>
          <button
            onClick={() => setCurrentView('scanner')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm"
          >
            <ScanLine className="w-4 h-4" />
            Nouveau Scan
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8">
        <StatsPanel />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-6">
        <div className="p-4 flex flex-col lg:flex-row items-start lg:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Rechercher par libellé, données, notes..."
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-slate-400" />
            <button
              onClick={() => {
                setCategoryFilter('all');
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                categoryFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tous
            </button>
            {(Object.entries(categoryConfig) as [ScanCategory, typeof categoryConfig.product][]).map(
              ([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => {
                    setCategoryFilter(key);
                    setCurrentPage(1);
                  }}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    categoryFilter === key
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cfg.icon}
                  {cfg.label}
                </button>
              )
            )}
          </div>
        </div>

        {/* Bulk actions */}
        {selectedIds.size > 0 && (
          <div className="px-4 pb-3 flex items-center gap-3">
            <span className="text-sm text-blue-600 font-medium">
              {selectedIds.size} sélectionné(s)
            </span>
            <button
              onClick={handleDeleteSelected}
              className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Supprimer
            </button>
            <button
              onClick={() => setSelectedIds(new Set())}
              className="text-sm text-slate-500 hover:text-slate-700 font-medium transition-colors"
            >
              Désélectionner
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredScans.length === 0 ? (
          <div className="py-16 text-center">
            <ScanLine className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Aucun scan trouvé</h3>
            <p className="text-sm text-slate-500">
              {searchQuery || categoryFilter !== 'all'
                ? 'Essayez de modifier vos filtres'
                : 'Commencez par scanner un QR code'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="px-4 py-3 text-left">
                      <button onClick={toggleSelectAll} className="text-slate-400 hover:text-slate-600">
                        {selectedIds.size === paginatedScans.length && paginatedScans.length > 0 ? (
                          <CheckSquare className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort('label')}
                        className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-700"
                      >
                        Libellé
                        <SortIcon field="label" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort('category')}
                        className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-700"
                      >
                        Catégorie
                        <SortIcon field="category" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Données
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort('timestamp')}
                        className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-700"
                      >
                        Date
                        <SortIcon field="timestamp" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-right">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Actions
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedScans.map((scan) => {
                    const config = categoryConfig[scan.category];
                    return (
                      <tr
                        key={scan.id}
                        className="border-b border-slate-50 hover:bg-blue-50/30 transition-colors cursor-pointer group"
                        onClick={() => setSelectedScan(scan)}
                      >
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => toggleSelect(scan.id)}
                            className="text-slate-400 hover:text-slate-600"
                          >
                            {selectedIds.has(scan.id) ? (
                              <CheckSquare className="w-4 h-4 text-blue-600" />
                            ) : (
                              <Square className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {scan.isFavorite && (
                              <Star className="w-3.5 h-3.5 text-amber-400" fill="currentColor" />
                            )}
                            <span className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors">
                              {scan.label}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${config.bg} ${config.color}`}
                          >
                            {config.icon}
                            {config.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-slate-500 font-mono truncate block max-w-[200px]">
                            {scan.rawData}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-slate-500">
                            {format(new Date(scan.timestamp), 'dd/MM/yy HH:mm')}
                          </span>
                        </td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setSelectedScan(scan)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                              title="Voir"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => toggleFavorite(scan.id)}
                              className={`p-1.5 rounded-lg transition-colors ${
                                scan.isFavorite
                                  ? 'text-amber-400 hover:bg-amber-50'
                                  : 'text-slate-400 hover:text-amber-400 hover:bg-amber-50'
                              }`}
                              title="Favori"
                            >
                              <Star
                                className="w-4 h-4"
                                fill={scan.isFavorite ? 'currentColor' : 'none'}
                              />
                            </button>
                            <button
                              onClick={() => deleteScan(scan.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-slate-100">
              {paginatedScans.map((scan) => {
                const config = categoryConfig[scan.category];
                return (
                  <div
                    key={scan.id}
                    className="p-4 hover:bg-blue-50/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedScan(scan)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {scan.isFavorite && (
                            <Star className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" fill="currentColor" />
                          )}
                          <span className="text-sm font-semibold text-slate-900 truncate">
                            {scan.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-mono truncate mb-2">
                          {scan.rawData}
                        </p>
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium border ${config.bg} ${config.color}`}
                          >
                            {config.icon}
                            {config.label}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {format(new Date(scan.timestamp), 'dd/MM HH:mm')}
                          </span>
                        </div>
                      </div>
                      <Eye className="w-4 h-4 text-slate-300 flex-shrink-0 mt-1" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  {filteredScans.length} résultat(s) - Page {currentPage}/{totalPages}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Précédent
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 text-sm font-medium rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Suivant
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardView;
