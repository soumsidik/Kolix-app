import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Globe, ShieldCheck, MapPin, Truck } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const Pricing = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-emerald-600 transition">
            <ArrowLeft className="w-5 h-5" /> Retour à l'accueil
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">K</div>
            <span className="text-xl font-black text-emerald-900 tracking-tight">KOLIX</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Notre plan exclusif : <span className="text-emerald-600">Kolix Empire</span></h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            L'offre panafricaine ultime. Vendez dans 9 pays d'Afrique Francophone. Nous gérons le stockage, le closing et la livraison à votre place.
          </p>
        </div>

        {/* Empire Details */}
        <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl relative mb-24">
          <div className="absolute -top-20 -right-20 p-12 opacity-10 pointer-events-none">
            <Globe className="w-96 h-96 text-emerald-500" />
          </div>

          <div className="grid lg:grid-cols-2 relative z-10">

            {/* Left Col: Pricing & Features */}
            <div className="p-8 lg:p-12 text-white border-b lg:border-b-0 lg:border-r border-gray-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-semibold mb-6 ring-1 ring-emerald-500/50">
                Fulfillment & vente panafricaine
              </div>

              <div className="mb-8">
                <span className="text-sm font-medium text-gray-400 uppercase tracking-wider block mb-2">Prix de base</span>
                <div>
                  <span className="text-5xl font-extrabold text-white">25 000</span>
                  <span className="text-xl text-gray-400 font-medium ml-2">FCFA / mois</span>
                </div>
                <p className="mt-2 text-emerald-400 font-medium flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Inclut 1 pays de base
                </p>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl mb-8 border border-white/10 backdrop-blur-sm">
                <h4 className="font-semibold text-lg mb-2 text-white">Extension Géographique</h4>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-white">+ 3 000</span>
                  <span className="text-gray-400">FCFA / mois</span>
                </div>
                <p className="text-sm text-gray-400">par pays additionnel activé.</p>

                <div className="mt-5 pt-5 border-t border-white/10">
                  <p className="text-sm text-emerald-300 font-mono leading-relaxed">
                    Exemple :<br /> Base (25 000) + 4 pays supplémentaires (12 000) = <strong className="text-white text-base">37 000 FCFA / mois</strong>
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="font-semibold text-white">Inclus dans le plan Empire :</h4>
                <ul className="space-y-3">
                  <li className="flex gap-2 text-gray-300 text-sm"><CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" /> Commandes et utilisateurs illimités</li>
                  <li className="flex gap-2 text-gray-300 text-sm"><CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" /> Pixels Meta & API Conversion en un clic</li>
                  <li className="flex gap-2 text-gray-300 text-sm"><CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" /> WhatsApp Marketing avancé complet</li>
                </ul>
              </div>

              <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-14 text-lg shadow-emerald-600/30 shadow-lg border-0">
                Contacter un conseiller Kolix Empire
              </Button>
            </div>

            {/* Right Col: Logistics & Countries */}
            <div className="p-8 lg:p-12 text-gray-300 bg-black/20">
              <h3 className="text-2xl font-bold text-white mb-8">Service de Fulfillment Inclus</h3>
              <ul className="space-y-6 mb-12">
                <li className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-inner"><ShieldCheck className="w-6 h-6" /></div>
                  <div>
                    <strong className="text-white block mb-1 text-lg">Entrepôts Kolix</strong>
                    <span className="text-gray-400 leading-relaxed block">Réception et stockage sécurisé de vos marchandises dans nos entrepôts locaux.</span>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-inner"><CheckCircle className="w-6 h-6" /></div>
                  <div>
                    <strong className="text-white block mb-1 text-lg">Closing & Traitement</strong>
                    <span className="text-gray-400 leading-relaxed block">Nos équipes gèrent la confirmation téléphonique et le traitement des commandes.</span>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-inner"><Truck className="w-6 h-6" /></div>
                  <div>
                    <strong className="text-white block mb-1 text-lg">Livraison Finale</strong>
                    <span className="text-gray-400 leading-relaxed block">Livraison rapide et sécurisée directement aux clients finaux à travers l'Afrique.</span>
                  </div>
                </li>
              </ul>

              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><MapPin className="text-emerald-500 w-6 h-6" /> Couverture Géographique</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: "Côte d'Ivoire", status: "Inclus (défaut)", active: true },
                  { name: "Mali", status: "Option", active: false },
                  { name: "Burkina Faso", status: "Option", active: false },
                  { name: "Sénégal", status: "Option", active: false },
                  { name: "Togo", status: "Option", active: false },
                  { name: "Bénin", status: "Option", active: false },
                  { name: "Guinée", status: "Option", active: false },
                  { name: "Niger", status: "Option", active: false },
                  { name: "Cameroun", status: "Option", active: false }
                ].map((c, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${c.active ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : 'bg-white/5 border-white/10 text-gray-400'} text-xs flex flex-col items-center justify-center text-center transition-colors hover:bg-white/10`}>
                    <strong className="text-sm block mb-1">{c.name}</strong>
                    <span className={c.active ? "opacity-100" : "opacity-60"}>{c.status}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white py-8 text-center text-gray-400 border-t border-gray-200">
        <p>© 2026 KOLIX Inc. L'Afrique est votre marché.</p>
      </footer>
    </div>
  );
};

export default Pricing;
