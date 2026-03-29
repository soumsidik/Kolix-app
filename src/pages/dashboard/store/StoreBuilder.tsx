import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Table } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { ExternalLink, Copy, Palette, Smartphone, Monitor } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';

export const StoreBuilder = () => {
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [activePreview, setActivePreview] = useState<'mobile' | 'desktop'>('mobile');

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards] max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Boutique & Tunnels</h2>
          <p className="text-gray-500 mt-1">Gérez l'apparence de vos pages produits publiques et générez vos liens de vente.</p>
        </div>
        <Button 
          onClick={() => setShowThemeModal(true)} 
          className="mt-4 sm:mt-0 bg-gray-900 hover:bg-black text-white shadow-md shadow-gray-900/20"
        >
          <Palette className="w-4 h-4 mr-2"/> Éditeur de Thème
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
               <h3 className="font-bold text-gray-900">Pages Produits Actives</h3>
            </div>
            <Table columns={["Produit", "Lien Public (Tunnel)", "Statut", "Actions"]}>
               {[
                 { id: "montre-z", name: "Montre Connectée Z", views: 1452, conv: "3.2%" },
                 { id: "ecouteurs-pro", name: "Écouteurs sans fil Pro", views: 340, conv: "1.5%" },
               ].map((prod, i) => (
                 <tr key={i} className="hover:bg-gray-50/50 group border-b border-gray-50 last:border-0">
                   <td className="px-6 py-4 whitespace-nowrap">
                     <div className="font-bold text-gray-900">{prod.name}</div>
                     <div className="text-xs text-gray-400 mt-0.5">{prod.views} vues • {prod.conv} conversion</div>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <div className="flex items-center gap-2">
                       <span className="text-sm text-blue-600 font-medium hover:underline cursor-pointer flex items-center gap-1">
                         kolix.co/p/{prod.id} <ExternalLink className="w-3 h-3"/>
                       </span>
                     </div>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <Badge color="emerald">En ligne</Badge>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                     <button className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition" title="Copier le lien"><Copy className="w-4 h-4"/></button>
                     <button className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium text-sm rounded-lg transition">Personnaliser</button>
                   </td>
                 </tr>
               ))}
            </Table>
          </div>
        </div>

        {/* Aperçu Rapide */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm sticky top-24">
             <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
               <h3 className="font-bold text-gray-900 text-sm uppercase tracking-widest">Aperçu en direct</h3>
               <div className="flex bg-gray-100 p-1 rounded-lg">
                 <button onClick={() => setActivePreview('mobile')} className={`p-1.5 rounded-md transition ${activePreview === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}><Smartphone className="w-4 h-4"/></button>
                 <button onClick={() => setActivePreview('desktop')} className={`p-1.5 rounded-md transition ${activePreview === 'desktop' ? 'bg-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}><Monitor className="w-4 h-4"/></button>
               </div>
             </div>

             {/* Skeleton Preview Mobile */}
             <div className="bg-gray-50 rounded-[2rem] border-8 border-gray-200 h-[400px] w-full overflow-hidden flex flex-col items-center relative shadow-inner">
                {/* Header Navbar */}
                <div className="w-full h-12 bg-white border-b border-gray-200 flex justify-center items-center">
                   <div className="h-4 w-20 bg-gray-200 rounded"></div>
                </div>
                {/* Image */}
                <div className="w-full h-48 bg-gray-200"></div>
                {/* Content */}
                <div className="w-full p-4 space-y-3">
                   <div className="h-5 w-3/4 bg-gray-300 rounded"></div>
                   <div className="h-4 w-1/4 bg-emerald-200 rounded"></div>
                   <div className="h-10 w-full bg-emerald-600 rounded-lg mt-4 flex items-center justify-center">
                     <div className="h-3 w-32 bg-white/50 rounded"></div>
                   </div>
                </div>
             </div>
             
             <div className="mt-4 text-center">
               <a href="/p/montre-z" target="_blank" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center justify-center gap-1">Voir la page réelle <ExternalLink className="w-4 h-4"/></a>
             </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
        title="Éditeur de Thème"
        description="Personnalisez les couleurs et la confiance de votre boutique."
        icon={<Palette className="w-5 h-5"/>}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowThemeModal(false)}>Annuler</Button>
            <Button className="bg-gray-900 text-white" onClick={() => setShowThemeModal(false)}>Appliquer le thème</Button>
          </>
        }
      >
        <div className="space-y-6">
          <div>
            <label className="text-sm font-bold text-gray-900 block mb-3">Couleur du Bouton (CTA)</label>
            <div className="flex gap-3">
               {['#10b981', '#0ea5e9', '#f97316', '#e11d48', '#1f2937'].map(color => (
                 <button key={color} className="w-10 h-10 rounded-full border-2 border-white ring-2 focus:ring-4 transition-all" style={{backgroundColor: color, '--tw-ring-color': color} as React.CSSProperties}></button>
               ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-100">
            <label className="text-sm font-bold text-gray-900 block mb-3">Badges de Confiance (Affichés sur la page)</label>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-gray-900 border-gray-300 rounded focus:ring-gray-900" />
                <span className="text-sm font-medium text-gray-700">Paiement à la livraison 🚚</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-gray-900 border-gray-300 rounded focus:ring-gray-900" />
                <span className="text-sm font-medium text-gray-700">Satisfait ou Remboursé 🛡️</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-gray-900 border-gray-300 rounded focus:ring-gray-900" />
                <span className="text-sm font-medium text-gray-700">Service Client 24/7 📞</span>
              </label>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default StoreBuilder;
