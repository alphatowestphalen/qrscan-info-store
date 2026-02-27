import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { ScanCategory } from '@/types/scan';
import {
  TrendingUp,
  Calendar,
  Star,
  Package,
  User,
  Globe,
  FileText,
  Tag,
  BarChart3,
} from 'lucide-react';

const categoryConfig: Record<ScanCategory, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  product: { label: 'Produits', icon: <Package className="w-4 h-4" />, color: 'text-blue-600', bg: 'bg-blue-100' },
  contact: { label: 'Contacts', icon: <User className="w-4 h-4" />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  url: { label: 'URLs', icon: <Globe className="w-4 h-4" />, color: 'text-violet-600', bg: 'bg-violet-100' },
  document: { label: 'Documents', icon: <FileText className="w-4 h-4" />, color: 'text-amber-600', bg: 'bg-amber-100' },
  custom: { label: 'Personnalisé', icon: <Tag className="w-4 h-4" />, color: 'text-slate-600', bg: 'bg-slate-100' },
};

const StatsPanel: React.FC = () => {
  const { stats } = useAppContext();

  const mainStats = [
    {
      label: 'Total Scans',
      value: stats.total,
      icon: <BarChart3 className="w-5 h-5" />,
      color: 'from-blue-500 to-indigo-500',
      bg: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      label: 'Aujourd\'hui',
      value: stats.today,
      icon: <Calendar className="w-5 h-5" />,
      color: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      label: 'Cette Semaine',
      value: stats.thisWeek,
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'from-violet-500 to-purple-500',
      bg: 'bg-violet-50',
      textColor: 'text-violet-600',
    },
    {
      label: 'Favoris',
      value: stats.favorites,
      icon: <Star className="w-5 h-5" />,
      color: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
  ];

  const maxCategoryCount = Math.max(...Object.values(stats.byCategory), 1);

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {mainStats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-slate-100/50 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center ${stat.textColor}`}>
                {stat.icon}
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-5">Répartition par Catégorie</h3>
        <div className="space-y-4">
          {(Object.entries(stats.byCategory) as [ScanCategory, number][]).map(([cat, count]) => {
            const config = categoryConfig[cat];
            const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
            return (
              <div key={cat} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 ${config.bg} rounded-lg flex items-center justify-center ${config.color}`}>
                      {config.icon}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{config.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{count}</span>
                    <span className="text-xs text-slate-400">({percentage.toFixed(0)}%)</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${
                      cat === 'product'
                        ? 'from-blue-400 to-blue-600'
                        : cat === 'contact'
                        ? 'from-emerald-400 to-emerald-600'
                        : cat === 'url'
                        ? 'from-violet-400 to-violet-600'
                        : cat === 'document'
                        ? 'from-amber-400 to-amber-600'
                        : 'from-slate-400 to-slate-600'
                    } transition-all duration-500`}
                    style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
