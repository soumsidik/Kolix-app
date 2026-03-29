import { useState } from 'react';
import { Table } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Modal } from '../../../components/ui/Modal';
import { Plus, Trash2, Edit2, ShieldAlert } from 'lucide-react';

export const TeamManagement = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Utilisateurs & Sécurité</h2>
          <p className="text-gray-500 mt-1">Gérez les accès de vos collaborateurs et partenaires.</p>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          className="mt-4 sm:mt-0 bg-gray-900 text-white hover:bg-gray-800"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter un tiers
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table columns={["Collaborateur", "Contact", "Fonction", "Dernière Connexion", "Actions"]}>
          {[
            { name: "John Doe (Vous)", email: "john@kolix.co", role: "Propriétaire SuperAdmin", color: "emerald" as any, last: "En ligne" },
            { name: "Alice Dupont", email: "alice@kolix.co", role: "Manager Logistique", color: "blue" as any, last: "Hier, 14:30" },
            { name: "Marc Olivier", email: "marc@kolix.co", role: "Comptable", color: "orange" as any, last: "Il y a 2 jours" },
          ].map((u, i) => (
            <tr key={i} className="hover:bg-gray-50/50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-xs">{u.name.charAt(0)}</div>
                  <span className="text-sm font-bold text-gray-900">{u.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge color={u.color}>{u.role}</Badge>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.last}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 flex items-center gap-2">
                <button className="p-1.5 hover:bg-blue-50 hover:text-blue-600 rounded-md transition"><Edit2 className="w-4 h-4" /></button>
                {i !== 0 && <button className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md transition"><Trash2 className="w-4 h-4" /></button>}
              </td>
            </tr>
          ))}
        </Table>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Nouveau Collaborateur"
        description="Créez un accès sécurisé pour votre collaborateur."
        icon={<ShieldAlert className="w-5 h-5" />}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button onClick={() => setShowModal(false)}>Créer l'accès</Button>
          </>
        }
      >
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <div className="space-y-4">
          <Input label="Nom & Prénom" placeholder="Ex: Jean Martin" required />
          <Input label="Email ou Téléphone" placeholder="Ex: jean@kolix.co" required />

          <div className="pt-2">
            <label className="text-sm font-bold text-gray-900 block mb-3">Permissions et Accès</label>
            <div className="space-y-2 border border-gray-200 rounded-xl p-3 bg-gray-50 max-h-48 overflow-y-auto custom-scrollbar">
              {[
                "Module Catalogue (Création/Modif. de produits)",
                "Module Commandes (Suivi et Validation)",
                "Module Comptabilité (Accès Finances sensibles)",
                "Module CRM (Clients)",
                "Module WhatsApp Marketing"
              ].map((perm, i) => (
                <label key={i} className="flex items-start gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition border border-transparent hover:border-gray-200 hover:shadow-sm">
                  <input type="checkbox" className="w-5 h-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded mt-0.5" />
                  <span className="text-sm font-medium text-gray-700 leading-tight">{perm}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TeamManagement;
