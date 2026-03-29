import { useState, useRef, useEffect } from 'react';
import { Table } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Modal } from '../../../components/ui/Modal';
import { Plus, Phone, Eye, Copy, MoreHorizontal, Mic, Camera, UploadCloud, Trash2, Edit, Package, MapPin, CreditCard } from 'lucide-react';

const MOCK_ORDERS = [
  { id: "CMD-001", date: "Aujourd'hui, 10:45", client: "Marie Dubois", phone: "0102030405", loc: "Abidjan, Cocody", amount: "45 000 FCFA", status: "En cours", color: "blue" as any, items: [{ name: "Montre Connectée Z", quantity: 1, price: 25000 }, { name: "Écouteurs Pro", quantity: 1, price: 20000 }] },
  { id: "CMD-002", date: "Hier, 15:30", client: "Paul Martin", phone: "0102030405", loc: "Dakar, Plateau", amount: "12 500 FCFA", status: "Livrée", color: "emerald" as any, items: [{ name: "Casque Audio", quantity: 1, price: 12500 }] },
  { id: "CMD-003", date: "Hier, 09:15", client: "Sarah Koné", phone: "0102030405", loc: "Bamako, ACI 2000", amount: "25 000 FCFA", status: "Annulée", color: "red" as any, items: [{ name: "Batterie Externe", quantity: 2, price: 12500 }] },
  { id: "CMD-004", date: "Lun, 14:00", client: "Jean Dupont", phone: "0102030405", loc: "Abidjan, Yopougon", amount: "15 000 FCFA", status: "Reportée", color: "orange" as any, items: [{ name: "Support Téléphone", quantity: 3, price: 5000 }] },
  { id: "CMD-005", date: "Lun, 14:00", client: "Jean Dupont", phone: "0102030405", loc: "Abidjan, Yopougon", amount: "15 000 FCFA", status: "Contestée", color: "lime" as any, items: [{ name: "Chargeur Rapide", quantity: 1, price: 15000 }] },
  { id: "CMD-006", date: "Lun, 14:00", client: "Jean Dupont", phone: "0102030405", loc: "Abidjan, Yopougon", amount: "15 000 FCFA", status: "Injoignable", color: "gray" as any, items: [{ name: "Coque iPhone", quantity: 1, price: 15000 }] },
];

export const OrderList = () => {
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  // Custom dropdown logic
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDropdownAction = (action: 'edit' | 'delete', order: any) => {
    setActiveDropdown(null);
    if (action === 'edit') {
      setShowModal(true);
    } else if (action === 'delete') {
      if (window.confirm(`Voulez-vous vraiment supprimer la commande ${order.id} ?`)) {
        console.log("Suppression simulée", order.id);
      }
    }
  };

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards]" ref={dropdownRef}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Suivi des Commandes</h2>
          <p className="text-gray-500 mt-1">Gérez le flux de vente et le cycle de livraison.</p>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          className="mt-4 sm:mt-0 shadow-md shadow-emerald-600/20"
        >
          <Plus className="w-4 h-4 mr-2" /> Nouvelle Commande
        </Button>
      </div>

      {/* KPI Stats Commande */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Commandes', value: '184', color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Livrées', value: '142', color: 'bg-blue-50 text-blue-700' },
          { label: 'En Cours', value: '35', color: 'bg-gray-50 text-gray-700' },
          { label: 'Annulées/Retour', value: '7', color: 'bg-red-50 text-red-700' },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-xl shadow-sm border border-gray-100 ${stat.color} flex flex-col items-center justify-center`}>
            <span className="text-sm font-semibold opacity-80 uppercase tracking-widest mb-1">{stat.label}</span>
            <span className="text-3xl font-black">{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-visible">
        <Table columns={["Num", "Date", "Client", "Localisation", "Montant", "Statut", "Actions"]}>
          {MOCK_ORDERS.map((item, i) => (
            <tr key={i} className="hover:bg-gray-50/50 group border-b border-gray-50 last:border-0 relative">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 cursor-pointer" onClick={() => { setSelectedOrder(item); setShowViewModal(true); }}>{item.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-bold text-gray-900">{item.client}</div>
                <div className="text-xs text-gray-500">{item.phone}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.loc}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{item.amount}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge color={item.color}>{item.status}</Badge>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 flex items-center gap-2">
                <button className="p-1.5 hover:bg-emerald-50 hover:text-emerald-600 rounded-md transition" title="Appeler le client"><Phone className="w-4 h-4" /></button>
                <button
                  className="p-1.5 hover:bg-blue-50 hover:text-blue-600 rounded-md transition"
                  title="Voir le détail"
                  onClick={() => { setSelectedOrder(item); setShowViewModal(true); }}
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1.5 hover:bg-gray-100 hover:text-gray-900 rounded-md transition" title="Copier informations"><Copy className="w-4 h-4" /></button>
                <div className="relative">
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === item.id ? null : item.id) }}
                    className="p-1.5 hover:bg-gray-100 hover:text-gray-900 rounded-md transition"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  {activeDropdown === item.id && (
                    <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-[100]">
                      <button
                        onClick={() => handleDropdownAction('edit', item)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                      >
                        <Edit className="w-4 h-4" /> Modifier
                      </button>
                      <button
                        onClick={() => handleDropdownAction('delete', item)}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" /> Supprimer
                      </button>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </div>

      {/* Vue Détail Modale */}
      {selectedOrder && (
        <Modal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          title={`Détails de la Commande : ${selectedOrder.id}`}
          description="Informations complètes et journal d'activité."
          icon={<Package className="w-5 h-5" />}
          size="md"
          footer={
            <>
              <Button variant="outline" onClick={() => setShowViewModal(false)}>Fermer</Button>
              <Button className="bg-blue-600 text-white shadow-md shadow-blue-600/20" onClick={() => { setShowViewModal(false); setShowModal(true); }}>Modifier cette commande</Button>
            </>
          }
        >
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Statut Actuel</p>
                <Badge color={selectedOrder.color}>{selectedOrder.status}</Badge>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Date</p>
                <p className="text-sm font-medium text-gray-900">{selectedOrder.date}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-gray-900 tracking-widest flex items-center gap-2 border-b border-gray-100 pb-2"><Phone className="w-4 h-4 text-gray-400" /> Client</h4>
                <div>
                  <p className="text-sm font-bold text-gray-900">{selectedOrder.client}</p>
                  <p className="text-sm text-gray-600">{selectedOrder.phone}</p>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-gray-900 tracking-widest flex items-center gap-2 border-b border-gray-100 pb-2"><MapPin className="w-4 h-4 text-gray-400" /> Livraison</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedOrder.loc}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-gray-900 tracking-widest flex items-center gap-2 border-b border-gray-100 pb-2"><Package className="w-4 h-4 text-gray-400" /> Contenu</h4>
              <div className="space-y-2">
                {selectedOrder.items?.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700"><span className="font-bold text-gray-400 mr-2">{item.quantity}x</span>{item.name}</span>
                    <span className="font-medium text-gray-900">{item.price.toLocaleString('fr-FR')} F</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center bg-emerald-50 p-4 rounded-xl border border-emerald-100 mt-6">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                <span className="font-bold text-emerald-900">Montant Total</span>
              </div>
              <span className="text-xl font-black text-emerald-600">{selectedOrder.amount}</span>
            </div>
          </div>
        </Modal>
      )}

      {/* Saisie de Commande Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Saisir une Commande"
        description="Créez une nouvelle vente en quelques secondes."
        icon={<Plus className="w-6 h-6" />}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button className="shadow-md shadow-emerald-600/20" onClick={() => setShowModal(false)}>Valider & Enregistrer</Button>
          </>
        }
      >
        {/* Multimodal Entry Options */}
        <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-4 mb-6 sticky top-0 z-10 backdrop-blur-md">
          <p className="text-emerald-800 font-bold text-xs uppercase tracking-widest mb-3 text-center">Saisie Rapide Intelligente</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="flex items-center gap-2 bg-white border border-emerald-200 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 transition shadow-sm">
              <Mic className="w-4 h-4" /> Vocale
            </button>
            <button className="flex items-center gap-2 bg-white border border-emerald-200 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 transition shadow-sm">
              <Camera className="w-4 h-4" /> Photo Bon
            </button>
            <button className="flex items-center gap-2 bg-white border border-emerald-200 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 transition shadow-sm">
              <UploadCloud className="w-4 h-4" /> Importer CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-2">Informations Client</h3>
            <div className="space-y-4">
              <div>
                <Input label="Prénom & Nom" placeholder="Ex: Jean Martin" required />
              </div>
              <div>
                <Input label="Numéro de téléphone" placeholder="Ex: 01 02 03 04 05" required />
              </div>
              <div>
                <Input label="Adresse (Lieu de livraison)" placeholder="Ex: Prima Center, Zone 4" required />
              </div>
            </div>
          </div>

          <div className="space-y-6 bg-gray-50 p-6 rounded-2xl border border-gray-100 -mt-6 -mr-6 -mb-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-2">Panier & Logistique</h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Produit(s) commandé(s)</label>
                <select className="bg-white border border-gray-300 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 shadow-sm font-medium">
                  <option>Sélectionnez un article...</option>
                  <option>Montre Connectée Z (25 000 F)</option>
                  <option>Écouteurs sans fil Pro (15 000 F)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input label="Quantité" type="number" defaultValue={1} min={1} />
                <Input label="Remise spéciale (F)" type="number" placeholder="0" />
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm mb-2 text-gray-500">
                  <span>Sous-total HT</span>
                  <span>0 FCFA</span>
                </div>
                <div className="flex justify-between items-center text-sm mb-4 text-gray-500">
                  <span>Frais Livraison (est.)</span>
                  <span>1 500 FCFA</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-gray-200">
                  <span className="font-bold text-gray-900">Total Net</span>
                  <span className="text-3xl font-black text-emerald-600">0 F</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default OrderList;

