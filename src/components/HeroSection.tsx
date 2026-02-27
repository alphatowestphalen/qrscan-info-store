import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  ScanLine,
  LayoutDashboard,
  Zap,
  Shield,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Database,
  FileOutput,
} from 'lucide-react';

const HeroSection: React.FC = () => {
  const { setCurrentView, stats } = useAppContext();

  const features = [
    {
      icon: <ScanLine className="w-6 h-6" />,
      title: 'Scan Instantané',
      desc: 'Scannez n\'importe quel QR code en temps réel avec votre caméra',
      color: 'from-blue-500 to-cyan-400',
      bg: 'bg-blue-50',
      text: 'text-blue-600',
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Gestion Centralisée',
      desc: 'Organisez et catégorisez tous vos scans en un seul endroit',
      color: 'from-violet-500 to-purple-400',
      bg: 'bg-violet-50',
      text: 'text-violet-600',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Statistiques Avancées',
      desc: 'Visualisez vos données avec des tableaux de bord interactifs',
      color: 'from-emerald-500 to-teal-400',
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
    },
    {
      icon: <FileOutput className="w-6 h-6" />,
      title: 'Export Multi-Format',
      desc: 'Exportez vos données en CSV pour une intégration facile',
      color: 'from-amber-500 to-orange-400',
      bg: 'bg-amber-50',
      text: 'text-amber-600',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Sécurité Renforcée',
      desc: 'Vos données sont protégées et stockées localement',
      color: 'from-rose-500 to-pink-400',
      bg: 'bg-rose-50',
      text: 'text-rose-600',
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Multi-Appareil',
      desc: 'Compatible avec tous les appareils équipés d\'une caméra',
      color: 'from-indigo-500 to-blue-400',
      bg: 'bg-indigo-50',
      text: 'text-indigo-600',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-1.5">
                <Zap className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-medium text-blue-300">
                  Scan rapide et intelligent
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                  Scannez.{' '}
                  <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                    Organisez.
                  </span>{' '}
                  Gérez.
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                  La solution professionnelle pour capturer, organiser et gérer toutes vos 
                  données QR Code. Idéal pour l'inventaire, la logistique et le suivi de production.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setCurrentView('scanner')}
                  className="group flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
                >
                  <ScanLine className="w-5 h-5" />
                  Lancer le Scanner
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-base backdrop-blur-sm transition-all duration-300"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  Voir le Dashboard
                </button>
              </div>

              <div className="flex items-center gap-6 pt-2">
                {[
                  `${stats.total} scans enregistrés`,
                  'Catégorisation auto',
                  'Export CSV',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - QR Code graphic */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Animated rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-80 border border-blue-400/10 rounded-3xl animate-[spin_20s_linear_infinite]" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-72 h-72 border border-indigo-400/15 rounded-3xl animate-[spin_15s_linear_infinite_reverse]" />
                </div>

                {/* Main QR graphic */}
                <div className="relative w-64 h-64 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
                  {/* QR Code pattern */}
                  <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-1">
                    {Array.from({ length: 64 }).map((_, i) => {
                      const isCorner =
                        (i < 3 || (i >= 5 && i < 8)) && (Math.floor(i / 8) < 3) ||
                        (i % 8 < 3 && Math.floor(i / 8) >= 5) ||
                        (i % 8 >= 5 && Math.floor(i / 8) < 3);
                      const isActive = Math.random() > 0.4 || isCorner;
                      return (
                        <div
                          key={i}
                          className={`rounded-sm transition-all duration-1000 ${
                            isActive
                              ? 'bg-gradient-to-br from-blue-400 to-indigo-400'
                              : 'bg-white/5'
                          }`}
                          style={{
                            animationDelay: `${i * 50}ms`,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Scan line animation */}
                  <div className="absolute inset-x-6 top-6 bottom-6 overflow-hidden rounded-lg">
                    <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-[scan_2s_ease-in-out_infinite]" />
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-bounce">
                  {stats.today} aujourd'hui
                </div>
                <div className="absolute -bottom-4 -left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  Temps réel
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 46.7C840 53.3 960 66.7 1080 70C1200 73.3 1320 66.7 1380 63.3L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Une suite complète d'outils pour gérer efficacement vos données de scan QR Code
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group relative bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-100/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 ${feature.text} group-hover:scale-110 transition-transform`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: stats.total, label: 'Scans Total', suffix: '' },
              { value: stats.today, label: 'Scans Aujourd\'hui', suffix: '' },
              { value: stats.favorites, label: 'Favoris', suffix: '' },
              { value: Object.keys(stats.byCategory).length, label: 'Catégories', suffix: '' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-blue-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
            Lancez votre premier scan en quelques secondes. Aucune configuration requise.
          </p>
          <button
            onClick={() => setCurrentView('scanner')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
          >
            <ScanLine className="w-5 h-5" />
            Commencer à Scanner
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Keyframe for scan animation */}
      <style>{`
        @keyframes scan {
          0%, 100% { top: 0; }
          50% { top: calc(100% - 2px); }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;
