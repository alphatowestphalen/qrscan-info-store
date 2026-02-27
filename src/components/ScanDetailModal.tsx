import React, { useState, useEffect } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { ScanCategory } from '@/types/scan';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  X,
  Star,
  Trash2,
  Copy,
  ExternalLink,
  Edit3,
  Save,
  Package,
  User,
  Globe,
  FileText,
  Tag,
  Clock,
  Hash,
} from 'lucide-react';

const categoryConfig: Record<ScanCategory, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  product: { label: 'Produit', icon: <Package className="w-4 h-4" />, color: 'text-blue-600', bg: 'bg-blue-100' },
  contact: { label: 'Contact', icon: <User className="w-4 h-4" />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  url: { label: 'URL', icon: <Globe className="w-4 h-4" />, color: 'text-violet-600', bg: 'bg-violet-100' },
  document: { label: 'Document', icon: <FileText className="w-4 h-4" />, color: 'text-amber-600', bg: 'bg-amber-100' },
  custom: { label: 'Personnalisé', icon: <Tag className="w-4 h-4" />, color: 'text-slate-600', bg: 'bg-slate-100' },
};

const ScanDetailModal: React.FC = () => {
  const { selectedScan, setSelectedScan, updateScan, deleteScan, toggleFavorite } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editLabel, setEditLabel] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editCategory, setEditCategory] = useState<ScanCategory>('product');

  useEffect(() => {
    if (selectedScan) {
      setEditLabel(selectedScan.label);
      setEditNotes(selectedScan.notes);
      setEditCategory(selectedScan.category);
      setIsEditing(false);
    }
  }, [selectedScan]);

  if (!selectedScan) return null;

  const config = categoryConfig[selectedScan.category];

  const handleSave = () => {
    updateScan(selectedScan.id, {
      label: editLabel,
      notes: editNotes,
      category: editCategory,
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteScan(selectedScan.id);
    setSelectedScan(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedScan.rawData);
    import('sonner').then(({ toast }) => toast.success('Données copiées !'));
  };

  const isUrl = selectedScan.rawData.startsWith('http://') || selectedScan.rawData.startsWith('https://');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setSelectedScan(null)}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 rounded-t-2xl px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 ${config.bg} rounded-lg flex items-center justify-center ${config.color}`}>
              {config.icon}
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Détails du Scan</h2>
              <p className="text-xs text-slate-400">{config.label}</p>
            </div>
          </div>
          <button
            onClick={() => setSelectedScan(null)}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Label */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Libellé</label>
            {isEditing ? (
              <input
                type="text"
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)}
                className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="mt-1 text-lg font-semibold text-slate-900">{selectedScan.label}</p>
            )}
          </div>

          {/* Raw Data */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Données Brutes</label>
            <div className="mt-1 bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-sm font-mono text-slate-700 break-all leading-relaxed">
                {selectedScan.rawData}
              </p>
            </div>
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                Copier
              </button>
              {isUrl && (
                <a
                  href={selectedScan.rawData}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Ouvrir le lien
                </a>
              )}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Catégorie</label>
            {isEditing ? (
              <div className="mt-1 grid grid-cols-3 gap-2">
                {(Object.entries(categoryConfig) as [ScanCategory, typeof config][]).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => setEditCategory(key)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      editCategory === key
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cfg.icon}
                    {cfg.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-1">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${config.bg} ${config.color}`}>
                  {config.icon}
                  {config.label}
                </span>
              </div>
            )}
          </div>

          {/* Timestamp */}
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-slate-400" />
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Date & Heure</label>
              <p className="text-sm text-slate-700">
                {format(new Date(selectedScan.timestamp), "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })}
              </p>
            </div>
          </div>

          {/* ID */}
          <div className="flex items-center gap-3">
            <Hash className="w-4 h-4 text-slate-400" />
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">ID</label>
              <p className="text-xs text-slate-500 font-mono">{selectedScan.id}</p>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Notes</label>
            {isEditing ? (
              <textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                rows={3}
                className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Ajouter des notes..."
              />
            ) : (
              <p className="mt-1 text-sm text-slate-600">
                {selectedScan.notes || <span className="italic text-slate-400">Aucune note</span>}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="sticky bottom-0 bg-white border-t border-slate-100 rounded-b-2xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(selectedScan.id)}
              className={`p-2 rounded-lg transition-colors ${
                selectedScan.isFavorite
                  ? 'text-amber-500 bg-amber-50 hover:bg-amber-100'
                  : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
              }`}
            >
              <Star className="w-5 h-5" fill={selectedScan.isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Sauvegarder
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                Modifier
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanDetailModal;
