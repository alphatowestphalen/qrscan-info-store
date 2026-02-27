import React from 'react';
import { QrCode, Github, Mail, Globe, Shield, FileText, HelpCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <QrCode className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">ScanFlow</h3>
                <p className="text-xs text-slate-400">QR Scanner Pro</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Solution professionnelle de scan QR Code pour la gestion d'inventaire, 
              le suivi de production et la traçabilité des actifs.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Produit</h4>
            <ul className="space-y-3">
              {['Scanner QR', 'Tableau de Bord', 'Exportation', 'Intégrations', 'API'].map((item) => (
                <li key={item}>
                  <button className="text-sm text-slate-400 hover:text-white transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Ressources</h4>
            <ul className="space-y-3">
              {[
                { icon: <FileText className="w-3.5 h-3.5" />, label: 'Documentation' },
                { icon: <HelpCircle className="w-3.5 h-3.5" />, label: 'Centre d\'aide' },
                { icon: <Globe className="w-3.5 h-3.5" />, label: 'Blog' },
                { icon: <Shield className="w-3.5 h-3.5" />, label: 'Sécurité' },
              ].map((item) => (
                <li key={item.label}>
                  <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    {item.icon}
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li>
                <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                  alphatowestphalen.pro@gmail.com
                </button>
              </li>
              <li>
                <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </button>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-slate-500 mb-2">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2026 ScanFlow. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            {['Confidentialité', 'Conditions', 'Cookies'].map((item) => (
              <button key={item} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
