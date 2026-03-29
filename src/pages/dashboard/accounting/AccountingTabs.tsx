import { useState } from 'react';
import { Table } from '../../../components/ui/Table';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Modal } from '../../../components/ui/Modal';
import { Search, AlertCircle, Calculator, TrendingUp, TrendingDown, PackagePlus } from 'lucide-react';

export const AccountingTabs = () => {
  const [activeTab, setActiveTab] = useState('stock');
  const [showStockModal, setShowStockModal] = useState(false);

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards] max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Comptabilité & Inventaire</h2>
          <p className="text-gray-500 mt-1">Suivez automatiquement vos stocks, vos charges et votre rentabilité.</p>
        </div>
      </div>

      {/* TABS */}
      <div className="flex space-x-1 bg-gray-100/50 p-1 rounded-xl w-fit mb-6">
        {['stock', 'charges', 'profit'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
              activeTab === tab 
                ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-gray-200/50' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            {tab === 'profit' ? 'Bénéfice Global' : tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: STOCK */}
      {activeTab === 'stock' && (
        <div className="space-y-6 animate-[fadeInUp_0.2s_ease-out_forwards]">
          
          <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-800 text-sm">Alerte de Stock Faible</h4>
              <p className="text-sm text-red-700 mt-1">Le produit "Écouteurs sans fil Pro" a atteint son seuil critique (QR = 4). Un réapprovisionnement immédiat est conseillé.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 border-b border-gray-100 pb-5">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Rechercher par produit..." 
                  className="pl-9 bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5" 
                />
              </div>
              <div className="flex gap-3">
                <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg w-full p-2.5 text-gray-600">
                  <option>Période: Ce mois</option>
                  <option>Mois dernier</option>
                </select>
                <Button variant="primary" onClick={() => setShowStockModal(true)}>Mettre à jour un stock</Button>
              </div>
            </div>

            <Table columns={["No", "Nom Produit", "Quantité Init.", "QV (Vendue)", "QR (Reste)", "Statut"]}>
              {[
                { no: "P01", name: "Montre Connectée Z", q: 100, qv: 85, qr: 15, status: "Normal" },
                { no: "P02", name: "Écouteurs sans fil Pro", q: 200, qv: 196, qr: 4, status: "Faible" },
              ].map((s, i) => (
                <tr key={i} className="hover:bg-gray-50 border-b border-gray-50 last:border-0">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">{s.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{s.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{s.q} unités</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 font-bold">{s.qv} unités</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{s.qr} unités</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${s.qr < 5 ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
                      {s.qr < 5 ? 'Faible (< 5)' : 'Sain'}
                    </span>
                  </td>
                </tr>
              ))}
            </Table>
          </div>

        </div>
      )}

      {/* TAB CONTENT: CHARGES */}
      {activeTab === 'charges' && (
        <div className="grid lg:grid-cols-3 gap-6 animate-[fadeInUp_0.2s_ease-out_forwards]">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3 block">Saisir une Nouvelle Charge</h3>
              <form className="space-y-4">
                <Input label="Description / Libellé" placeholder="Achat cartons livraison" required />
                <Input label="Montant (FCFA)" type="number" placeholder="10 000" required />
                
                <div className="flex flex-col space-y-1">
                  <label className="text-sm font-medium text-gray-700">Catégorie</label>
                  <select className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:text-sm bg-white">
                    <option>Logistique & Emballage</option>
                    <option>Marketing / Publicité (Facebook Ads)</option>
                    <option>Salaire / Main d'oeuvre</option>
                    <option>Loyer / Entrepôt</option>
                    <option>Achat de marchandises</option>
                    <option>Autre (Variable)</option>
                  </select>
                </div>
                
                <Button fullWidth className="mt-4 shadow-md shadow-emerald-600/20">Enregistrer la dépense</Button>
              </form>
            </div>
          </div>
          
          <div className="lg:col-span-2">
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold text-gray-900">Historique des Charges (Ce mois)</h3>
                 <span className="text-xl font-black text-red-600 bg-red-50 px-3 py-1 rounded-lg border border-red-100">Total: 450 000 F</span>
               </div>
               
               <Table columns={["Date", "Libellé", "Catégorie", "Montant"]}>
                 {[
                   { date: "24 Mars", desc: "Campagne Facebook", cat: "Marketing", amount: "50 000 F" },
                   { date: "12 Mars", desc: "Fournisseur Chine (Achat Gros)", cat: "Achat marchandise", amount: "350 000 F" },
                   { date: "05 Mars", desc: "Sachets personnalisés", cat: "Emballage", amount: "50 000 F" },
                 ].map((c, i) => (
                   <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                     <td className="px-6 py-4 text-sm text-gray-500 font-medium">{c.date}</td>
                     <td className="px-6 py-4 text-sm font-bold text-gray-900">{c.desc}</td>
                     <td className="px-6 py-4 text-sm text-gray-500">{c.cat}</td>
                     <td className="px-6 py-4 text-sm font-black text-red-600">-{c.amount}</td>
                   </tr>
                 ))}
               </Table>
             </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: BENEFICE */}
      {activeTab === 'profit' && (
        <div className="space-y-6 animate-[fadeInUp_0.2s_ease-out_forwards]">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm text-center">
               <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4" />
               <p className="text-gray-500 font-semibold mb-2 uppercase tracking-wide text-sm">Chiffre d'Affaires Brut</p>
               <h3 className="text-4xl font-black text-gray-900">2 450 000</h3>
               <p className="text-sm text-gray-400 font-medium">FCFA</p>
            </div>
            
            <div className="flex items-center justify-center -mx-4 z-10 hidden md:flex">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-2xl text-gray-400 shadow-inner">
                -
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm text-center md:hidden">
               <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-2xl text-gray-400 shadow-inner mx-auto mb-4">-</div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm text-center">
               <TrendingDown className="w-12 h-12 text-red-500 mx-auto mb-4" />
               <p className="text-gray-500 font-semibold mb-2 uppercase tracking-wide text-sm">Total des Charges</p>
               <h3 className="text-4xl font-black text-gray-900">450 000</h3>
               <p className="text-sm text-gray-400 font-medium">FCFA</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-600 to-teal-800 rounded-3xl p-10 text-center shadow-2xl shadow-emerald-900/20 relative overflow-hidden mt-8">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="relative z-10 animate-[float_6s_ease-in-out_infinite]">
               <Calculator className="w-16 h-16 text-emerald-200 mx-auto mb-6 opacity-80" />
               <h3 className="text-emerald-100 font-bold uppercase tracking-widest mb-4">Marge Nette (Bénéfice)</h3>
               <div className="text-6xl md:text-7xl font-extrabold text-white tracking-tight mb-2 drop-shadow-md leading-tight">
                 2 000 000
               </div>
               <p className="text-emerald-200 font-bold text-xl inline-flex items-center gap-2 mt-2 bg-black/20 px-4 py-2 rounded-full">
                 FCFA de profit net ce mois-ci ! 🚀
               </p>
             </div>
          </div>
        </div>
      )}

      {/* Maj Stock Modal */}
      <Modal
        isOpen={showStockModal}
        onClose={() => setShowStockModal(false)}
        title="Mettre à jour un stock"
        description="Faites un réapprovisionnement ponctuel."
        icon={<PackagePlus className="w-5 h-5"/>}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowStockModal(false)}>Fermer</Button>
            <Button onClick={() => setShowStockModal(false)}>Valider l'Ajout (+)</Button>
          </>
        }
      >
        <div className="space-y-5">
           <div>
             <label className="text-sm font-medium text-gray-700 block mb-1">Sélectionner le produit</label>
             <select className="bg-white border border-gray-300 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-3 shadow-sm font-medium">
               <option>Montre Connectée Z (QR: 15)</option>
               <option>Écouteurs sans fil Pro (QR: 4) - CRITIQUE</option>
             </select>
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <Input label="Date livraison" type="date" required />
              <Input label="Quantité ajoutée" type="number" min={1} placeholder="+50" required />
           </div>

           <div className="bg-gray-50 p-4 border border-gray-100 rounded-xl mt-4 text-center">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-1">Nouveau Stock Total Est.</p>
              <p className="text-3xl font-black text-gray-900">--</p>
           </div>
        </div>
      </Modal>

    </div>
  );
};

export default AccountingTabs;
