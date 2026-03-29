import { Table } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Phone, ExternalLink, Download, MessageCircle, Star } from 'lucide-react';

export const Customers = () => {
  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
            CRM Clients <Badge color="emerald">Kolix Grow & Pro</Badge>
          </h2>
          <p className="text-gray-500 mt-1">Répertoire automatique alimenté par vos commandes !</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <Button variant="outline" className="text-emerald-700 border-emerald-200 bg-emerald-50 hover:bg-emerald-100">
            <MessageCircle className="w-4 h-4 mr-2"/> WhatsApp Message
          </Button>
          <Button variant="secondary"><Download className="w-4 h-4 mr-2"/> Exporter (.csv)</Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table columns={["Client", "Contact", "Produits Achetés", "Total Dépensé", "Dernier Achat", "Actions"]}>
          {[
            { id: 1, name: "Marie Dubois", initials: "MD", phone: "01 23 45 67 89", products: "Montre Z, Écouteurs...", spent: "40 000 F", last: "Aujourd'hui", vip: true },
            { id: 2, name: "Paul Martin", initials: "PM", phone: "07 08 09 10 11", products: "Sac à dos Urbain", spent: "12 000 F", last: "Il y a 2 jours", vip: false },
            { id: 3, name: "Sarah Koné", initials: "SK", phone: "05 44 33 22 11", products: "Montre Z", spent: "25 000 F", last: "Il y a 1 semaine", vip: false },
          ].map((client) => (
            <tr key={client.id} className="hover:bg-gray-50/50 group cursor-pointer transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm ${client.vip ? 'bg-gradient-to-br from-yellow-400 to-orange-400 text-white shadow-md' : 'bg-emerald-100 text-emerald-700'}`}>
                    {client.initials}
                  </div>
                  <div className="ml-4 flex items-center gap-2">
                    <div className="text-sm font-bold text-gray-900">{client.name}</div>
                    {client.vip && <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                {client.phone}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-[200px] truncate">
                {client.products}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-gray-900">
                {client.spent}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {client.last}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-2">
                 <button className="p-1.5 hover:bg-emerald-50 hover:text-emerald-600 rounded-md transition" title="Appeler"><Phone className="w-4 h-4"/></button>
                 <button className="p-1.5 hover:bg-blue-50 hover:text-blue-600 rounded-md transition" title="Voir l'historique complet"><ExternalLink className="w-4 h-4"/></button>
              </td>
            </tr>
          ))}
        </Table>
      </div>
    </div>
  );
};

export default Customers;
