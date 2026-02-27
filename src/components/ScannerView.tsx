import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { ScanCategory } from '@/types/scan';
import {
  Camera,
  CameraOff,
  ScanLine,
  Type,
  RotateCcw,
  CheckCircle2,
  Keyboard,
  Video,
  Loader2,
} from 'lucide-react';


const categoryOptions: { value: ScanCategory; label: string; color: string }[] = [
  { value: 'product', label: 'Produit', color: 'bg-blue-100 text-blue-700' },
  { value: 'contact', label: 'Contact', color: 'bg-emerald-100 text-emerald-700' },
  { value: 'url', label: 'URL', color: 'bg-violet-100 text-violet-700' },
  { value: 'document', label: 'Document', color: 'bg-amber-100 text-amber-700' },
  { value: 'custom', label: 'Personnalisé', color: 'bg-slate-100 text-slate-700' },
];

const ScannerView: React.FC = () => {
  const { addScan, settings, stats, isSaving } = useAppContext();

  const [mode, setMode] = useState<'camera' | 'manual'>('camera');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState('');
  const [manualLabel, setManualLabel] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ScanCategory>(settings.defaultCategory);
  const [lastScanned, setLastScanned] = useState<string | null>(null);
  const [scanCount, setScanCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scanIntervalRef = useRef<number | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    setCameraActive(false);
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: settings.cameraFacing,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);

        // Try using BarcodeDetector API if available
        if ('BarcodeDetector' in window) {
          const detector = new (window as any).BarcodeDetector({
            formats: ['qr_code', 'ean_13', 'ean_8', 'code_128', 'code_39', 'data_matrix'],
          });
          
          scanIntervalRef.current = window.setInterval(async () => {
            if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
              try {
                const barcodes = await detector.detect(videoRef.current);
                if (barcodes.length > 0) {
                  const data = barcodes[0].rawValue;
                  if (data && data !== lastScanned) {
                    setLastScanned(data);
                    addScan(data);
                    setScanCount((prev) => prev + 1);
                  }
                }
              } catch {}
            }
          }, 500);
        }
      }
    } catch (err: any) {
      setCameraError(
        err.name === 'NotAllowedError'
          ? 'Accès à la caméra refusé. Veuillez autoriser l\'accès dans les paramètres de votre navigateur.'
          : err.name === 'NotFoundError'
          ? 'Aucune caméra détectée sur cet appareil.'
          : `Erreur caméra: ${err.message}`
      );
    }
  }, [settings.cameraFacing, addScan, lastScanned]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualInput.trim() || isSaving) return;
    const inputData = manualInput.trim();
    const inputLabel = manualLabel.trim() || undefined;
    setManualInput('');
    setManualLabel('');
    setLastScanned(inputData);
    setScanCount((prev) => prev + 1);
    await addScan(inputData, selectedCategory, inputLabel);
  };

  const handleSimulateScan = async () => {
    if (isSaving) return;
    const sampleData = [
      'PRD-2026-' + String(Math.floor(Math.random() * 99999)).padStart(5, '0'),
      'https://example.com/item/' + Math.floor(Math.random() * 10000),
      'DOC-INV-2026-' + String(Math.floor(Math.random() * 9999)).padStart(4, '0'),
      'BEGIN:VCARD\nVERSION:3.0\nFN:Test User\nTEL:+33600000000\nEND:VCARD',
      'WH-ZONE-B' + Math.floor(Math.random() * 9) + '-RACK-' + Math.floor(Math.random() * 50),
      'ASSET-' + String(Math.floor(Math.random() * 9999)).padStart(4, '0'),
    ];
    const data = sampleData[Math.floor(Math.random() * sampleData.length)];
    setLastScanned(data);
    setScanCount((prev) => prev + 1);
    await addScan(data);
  };


  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Scanner QR Code</h1>
        <p className="text-slate-500">
          Utilisez votre caméra ou saisissez manuellement les données à enregistrer
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => {
            setMode('camera');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            mode === 'camera'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Video className="w-4 h-4" />
          Caméra
        </button>
        <button
          onClick={() => {
            stopCamera();
            setMode('manual');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            mode === 'manual'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Keyboard className="w-4 h-4" />
          Saisie Manuelle
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Scanner Area */}
        <div className="lg:col-span-2">
          {mode === 'camera' ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Camera viewport */}
              <div className="relative bg-slate-900 aspect-video">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  playsInline
                  muted
                />
                <canvas ref={canvasRef} className="hidden" />

                {!cameraActive && !cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <Camera className="w-16 h-16 text-slate-400 mb-4" />
                    <p className="text-slate-300 mb-6 text-center px-4">
                      Cliquez sur le bouton ci-dessous pour activer la caméra
                    </p>
                    <button
                      onClick={startCamera}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                      Activer la Caméra
                    </button>
                  </div>
                )}

                {cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <CameraOff className="w-16 h-16 text-red-400 mb-4" />
                    <p className="text-red-300 text-center mb-4 text-sm">{cameraError}</p>
                    <button
                      onClick={startCamera}
                      className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Réessayer
                    </button>
                  </div>
                )}

                {cameraActive && (
                  <>
                    {/* Scan overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-56 h-56 relative">
                        {/* Corner brackets */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-cyan-400 rounded-tl-lg" style={{ borderWidth: '3px' }} />
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-3 border-r-3 border-cyan-400 rounded-tr-lg" style={{ borderWidth: '3px' }} />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-3 border-l-3 border-cyan-400 rounded-bl-lg" style={{ borderWidth: '3px' }} />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-3 border-r-3 border-cyan-400 rounded-br-lg" style={{ borderWidth: '3px' }} />
                        {/* Scan line */}
                        <div className="absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-[scanLine_2s_ease-in-out_infinite]" />
                      </div>
                    </div>

                    {/* Camera controls */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                      <button
                        onClick={stopCamera}
                        className="flex items-center gap-2 bg-red-500/90 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-sm transition-colors"
                      >
                        <CameraOff className="w-4 h-4" />
                        Arrêter
                      </button>
                    </div>

                    {/* Status indicator */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-xs text-white font-medium">En cours de scan...</span>
                    </div>
                  </>
                )}
              </div>

              {/* Simulate button */}
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={handleSimulateScan}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/20 transition-all"
                >
                  <ScanLine className="w-5 h-5" />
                  Simuler un Scan (Démo)
                </button>
                <p className="text-xs text-slate-400 text-center mt-2">
                  Cliquez pour générer un scan de démonstration avec des données aléatoires
                </p>
              </div>
            </div>
          ) : (
            /* Manual Entry Form */
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Type className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Saisie Manuelle</h3>
                  <p className="text-sm text-slate-500">Entrez les données manuellement</p>
                </div>
              </div>

              <form onSubmit={handleManualSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Données du scan *
                  </label>
                  <textarea
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    placeholder="Collez ou saisissez les données ici (URL, code produit, texte...)"
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Libellé (optionnel)
                  </label>
                  <input
                    type="text"
                    value={manualLabel}
                    onChange={(e) => setManualLabel(e.target.value)}
                    placeholder="Nom ou description du scan"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Catégorie
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {categoryOptions.map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedCategory === cat.value
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSaving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                  {isSaving ? 'Enregistrement...' : 'Enregistrer le Scan'}
                </button>
              </form>
            </div>
          )}

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Session Stats */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Session Actuelle</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Scans cette session</span>
                <span className="text-lg font-bold text-blue-600">{scanCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Total enregistré</span>
                <span className="text-lg font-bold text-slate-900">{stats.total}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Aujourd'hui</span>
                <span className="text-lg font-bold text-emerald-600">{stats.today}</span>
              </div>
            </div>
          </div>

          {/* Last Scan */}
          {lastScanned && (
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-5">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="font-semibold text-emerald-900">Dernier Scan</h3>
              </div>
              <div className="bg-white rounded-xl p-3 border border-emerald-100">
                <p className="text-sm text-slate-700 font-mono break-all leading-relaxed">
                  {lastScanned}
                </p>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(lastScanned);
                  import('sonner').then(({ toast }) => toast.success('Copié !'));
                }}
                className="mt-3 text-xs text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
              >
                Copier dans le presse-papier
              </button>
            </div>
          )}

          {/* Quick Tips */}
          <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
            <h3 className="font-semibold text-blue-900 mb-3">Conseils</h3>
            <ul className="space-y-2">
              {[
                'Placez le QR code au centre du cadre',
                'Assurez un bon éclairage',
                'Gardez l\'appareil stable',
                'Distance optimale : 15-30 cm',
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-sm text-blue-800">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanLine {
          0%, 100% { top: 8px; }
          50% { top: calc(100% - 10px); }
        }
      `}</style>
    </div>
  );
};

export default ScannerView;
