import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Table } from '../../../components/ui/Table';
import { Input } from '../../../components/ui/Input';
import { Modal } from '../../../components/ui/Modal';
import { Plus, Edit2, Trash2, Eye, Sparkles, Image as ImageIcon } from 'lucide-react';

export const ProductList = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Catalogue Produits</h2>
          <p className="text-gray-500 mt-1">Gérez votre inventaire, ajoutez et analysez vos produits.</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 shadow-md shadow-emerald-600/20"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter un produit
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table columns={["Image", "Info Produit", "Prix", "Stock Initial", "Vendus", "Restant", "Actions"]}>
          {[
            { id: 1, name: "Montre Connectée Z", img: "⌚", cat: "Électronique", price: "25 000 FCFA", q: 100, qv: 85, qr: 15 },
            { id: 2, name: "Écouteurs sans fil Pro", img: "🎧", cat: "Électronique", price: "15 000 FCFA", q: 200, qv: 196, qr: 4 },
          ].map((item) => (
            <tr key={item.id} className="hover:bg-gray-50/50 group">
              <td className="px-6 py-4 whitespace-nowrap text-3xl">{item.img}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-bold text-gray-900">{item.name}</div>
                <div className="text-xs text-gray-500">{item.cat}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{item.price}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.q}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 font-medium">{item.qv}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-900 font-bold">{item.qr}</span>
                  {item.qr < 5 && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-3">
                <button className="text-gray-400 hover:text-emerald-600 transition"><Eye className="w-4 h-4" /></button>
                <button className="text-gray-400 hover:text-blue-600 transition"><Edit2 className="w-4 h-4" /></button>
                <button className="text-gray-400 hover:text-red-600 transition"><Trash2 className="w-4 h-4" /></button>
              </td>
            </tr>
          ))}
        </Table>
      </div>

      {/* Ajout d'un Produit Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Ajouter un produit"
        description="Complétez les informations pour l'ajouter au catalogue."
        icon={<Plus className="w-6 h-6" />}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Annuler</Button>
            <Button className="shadow-md shadow-emerald-600/20" onClick={() => setShowAddModal(false)}>Enregistrer au catalogue</Button>
          </>
        }
      >
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-2">Informations Générales</h3>
            <div className="space-y-4">
              <Input label="Nom du produit" placeholder="Ex: T-Shirt Premium Kolix" required />
              <Input label="Catégorie / Type" placeholder="Ex: Vêtements" required />
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
                <textarea className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-3 min-h-[100px] bg-gray-50/50" placeholder="Décrivez votre produit..."></textarea>
              </div>
            </div>

            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-2 mt-8">Tarification & Stock</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Input label="Prix standard" type="number" placeholder="0" required />
                  <span className="absolute right-3 top-9 text-gray-400 text-sm">F</span>
                </div>
                <div className="relative">
                  <Input label="Prix promo" type="number" placeholder="0" />
                  <span className="absolute right-3 top-9 text-gray-400 text-sm">F</span>
                </div>
              </div>
              <Input label="Stock initial (Quantité disponible)" type="number" placeholder="0" required />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-2">Médias</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 hover:border-emerald-400 transition-colors cursor-pointer group h-48 flex flex-col justify-center">
              <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-100 transition">
                <ImageIcon className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="text-sm font-bold text-gray-900">Cliquez pour ajouter</p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG jusqu'à 5MB</p>
            </div>

            <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl mt-4">
              <h4 className="font-bold text-emerald-800 flex items-center gap-2 mb-2 text-sm"><Sparkles className="w-4 h-4" /> Kolix AI Analysis</h4>
              <p className="text-xs text-emerald-700 leading-relaxed">
                Ce produit sera automatiquement monitoré par Kolix AI. Vous serez alerté 3 jours ouvrables avant la rupture estimée du stock.
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProductList;
