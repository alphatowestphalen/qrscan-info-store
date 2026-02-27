import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { ScanCategory } from '@/types/scan';
import {
  Volume2,
  VolumeX,
  Save,
  Camera,
  Tag,
  RotateCcw,
  Shield,
  Bell,
  Monitor,
  Smartphone,
} from 'lucide-react';



const categoryOptions: { value: ScanCategory; label: string }[] = [
  { value: 'product', label: 'Produit' },
  { value: 'contact', label: 'Contact' },
  { value: 'url', label: 'URL' },
  { value: 'document', label: 'Document' },
  { value: 'custom', label: 'Personnalisé' },
];

const SettingsView: React.FC = () => {
  const { settings, updateSettings } = useAppContext();

  const ToggleSwitch: React.FC<{
    enabled: boolean;
    onChange: (val: boolean) => void;
  }> = ({ enabled, onChange }) => (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
        enabled ? 'bg-blue-600' : 'bg-slate-200'
      }`}
    >
      <div
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Paramètres</h1>
        <p className="text-slate-500">Configurez votre expérience de scan</p>
      </div>

      <div className="space-y-6">
        {/* Scanner Settings */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Camera className="w-4 h-4 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">Scanner</h2>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {/* Camera Facing */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Caméra par défaut</p>
                  <p className="text-xs text-slate-500">Choisir la caméra à utiliser</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateSettings({ cameraFacing: 'environment' })}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    settings.cameraFacing === 'environment'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Arrière
                </button>
                <button
                  onClick={() => updateSettings({ cameraFacing: 'user' })}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    settings.cameraFacing === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Avant
                </button>
              </div>
            </div>

            {/* Default Category */}
            <div className="px-6 py-4">
              <div className="flex items-center gap-3 mb-3">
                <Tag className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Catégorie par défaut</p>
                  <p className="text-xs text-slate-500">
                    Catégorie utilisée pour la saisie manuelle
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 ml-8">
                {categoryOptions.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => updateSettings({ defaultCategory: cat.value })}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      settings.defaultCategory === cat.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Bell className="w-4 h-4 text-emerald-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">Notifications & Feedback</h2>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {/* Sound */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {settings.soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-slate-400" />
                ) : (
                  <VolumeX className="w-5 h-5 text-slate-400" />
                )}
                <div>
                  <p className="text-sm font-medium text-slate-900">Son de scan</p>
                  <p className="text-xs text-slate-500">Émettre un son lors d'un scan réussi</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={settings.soundEnabled}
                onChange={(val) => updateSettings({ soundEnabled: val })}
              />
            </div>

            {/* Vibration */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-slate-400" />

                <div>
                  <p className="text-sm font-medium text-slate-900">Vibration</p>
                  <p className="text-xs text-slate-500">Vibrer lors d'un scan réussi (mobile)</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={settings.vibrationEnabled}
                onChange={(val) => updateSettings({ vibrationEnabled: val })}
              />
            </div>

            {/* Auto-save */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Save className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Sauvegarde automatique</p>
                  <p className="text-xs text-slate-500">
                    Enregistrer automatiquement chaque scan
                  </p>
                </div>
              </div>
              <ToggleSwitch
                enabled={settings.autoSave}
                onChange={(val) => updateSettings({ autoSave: val })}
              />
            </div>
          </div>
        </div>

        {/* Data & Privacy */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-violet-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">Données & Confidentialité</h2>
            </div>
          </div>

          <div className="px-6 py-5 space-y-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm text-blue-800 leading-relaxed">
                Toutes vos données sont stockées localement dans votre navigateur. 
                Aucune donnée n'est envoyée à des serveurs externes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?')) {
                    updateSettings({
                      soundEnabled: true,
                      autoSave: true,
                      vibrationEnabled: true,
                      defaultCategory: 'product',
                      cameraFacing: 'environment',
                    });
                  }
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Réinitialiser les paramètres
              </button>
            </div>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 text-center">
          <p className="text-sm text-slate-500">
            <span className="font-semibold text-slate-700">ScanFlow</span> v1.0.0
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Application de scan QR Code professionnelle
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
