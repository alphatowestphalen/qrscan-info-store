import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import Header from './Header';
import Footer from './Footer';
import HeroSection from './HeroSection';
import ScannerView from './ScannerView';
import DashboardView from './DashboardView';
import SettingsView from './SettingsView';
import ScanDetailModal from './ScanDetailModal';
import {
  Loader2,
  AlertTriangle,
  RefreshCw,
  QrCode,
  Database,
  CloudOff,
} from 'lucide-react';

const LoadingSkeleton: React.FC = () => (
  <div className="min-h-screen bg-slate-50 flex flex-col">
    {/* Skeleton Header */}
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="h-5 w-24 bg-slate-200 rounded animate-pulse" />
              <div className="h-3 w-20 bg-slate-100 rounded mt-1 animate-pulse" />
            </div>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-9 w-28 bg-slate-100 rounded-lg animate-pulse hidden md:block" />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Loading Content */}
    <main className="flex-1 flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative mx-auto w-20 h-20">
          <div className="absolute inset-0 bg-blue-100 rounded-2xl animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Database className="w-8 h-8 text-blue-600 animate-pulse" />
          </div>
          <Loader2 className="absolute -top-2 -right-2 w-6 h-6 text-blue-500 animate-spin" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Chargement des données</h2>
          <p className="text-sm text-slate-500 mt-1">Connexion à la base de données...</p>
        </div>
        <div className="flex justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </main>
  </div>
);

const ErrorState: React.FC<{ error: string; onRetry: () => void }> = ({ error, onRetry }) => (
  <div className="min-h-screen bg-slate-50 flex flex-col">
    {/* Minimal Header */}
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
                ScanFlow
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Error Content */}
    <main className="flex-1 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-red-100 shadow-lg p-8 text-center space-y-6">
        <div className="mx-auto w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center">
          <CloudOff className="w-8 h-8 text-red-500" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Erreur de connexion</h2>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            Impossible de se connecter à la base de données. Vérifiez votre connexion internet et réessayez.
          </p>
        </div>
        <div className="bg-red-50 rounded-xl p-3 border border-red-100">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-red-700 text-left font-mono break-all">{error}</p>
          </div>
        </div>
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          Réessayer
        </button>
      </div>
    </main>
  </div>
);

const SavingIndicator: React.FC = () => (
  <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/30 animate-in fade-in slide-in-from-bottom-4">
    <Loader2 className="w-4 h-4 animate-spin" />
    <span className="text-sm font-medium">Enregistrement...</span>
  </div>
);

const AppLayout: React.FC = () => {
  const { currentView, selectedScan, loadingState, dbError, retryLoad, isSaving } = useAppContext();

  if (loadingState === 'loading' || loadingState === 'idle') {
    return <LoadingSkeleton />;
  }

  if (loadingState === 'error' && dbError) {
    return <ErrorState error={dbError} onRetry={retryLoad} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HeroSection />;
      case 'scanner':
        return <ScannerView />;
      case 'dashboard':
        return <DashboardView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <HeroSection />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <main className="flex-1">
        {renderView()}
      </main>
      <Footer />
      {selectedScan && <ScanDetailModal />}
      {isSaving && <SavingIndicator />}
    </div>
  );
};

export default AppLayout;
