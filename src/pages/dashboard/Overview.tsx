import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Users, ShoppingBag, DollarSign, PackageOpen } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { StatCard } from '../../components/shared/StatCard';
import { Table } from '../../components/ui/Table';

const dataSales = [
  { name: 'Lun', sales: 4000 },
  { name: 'Mar', sales: 3000 },
  { name: 'Mer', sales: 2000 },
  { name: 'Jeu', sales: 2780 },
  { name: 'Ven', sales: 1890 },
  { name: 'Sam', sales: 2390 },
  { name: 'Dim', sales: 3490 },
];

const dataCategories = [
  { name: 'Vêtements', value: 400 },
  { name: 'Électronique', value: 300 },
  { name: 'Maison', value: 300 },
  { name: 'Beauté', value: 200 },
];

export const Overview = () => {
  return (
    <div className="space-y-6 animate-[fadeInUp_0.4s_ease-out_forwards]">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Vue d'ensemble</h1>
          <p className="text-gray-500 mt-1">Gérez vos performances et analysez vos ventes en temps réel.</p>
        </div>
        <div className="hidden sm:block">
          <select className="bg-white border border-gray-300 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 shadow-sm font-medium">
            <option>Aujourd'hui</option>
            <option>Cette Semaine</option>
            <option>Ce Mois</option>
            <option>Cette Année</option>
          </select>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard title="Visites" value="2 450" trend="12%" trendUp={true} icon={<Users size={22} />} />
        <StatCard title="Commandes" value="184" trend="5%" trendUp={true} icon={<ShoppingBag size={22} />} />
        <StatCard title="Ventes Réussies" value="170" trend="2%" trendUp={false} icon={<PackageOpen size={22} />} />
        <StatCard title="CA Global" value="2 450 000 FCFA" trend="18%" trendUp={true} icon={<DollarSign size={22} />} />
      </div>

      {/* Financial Summaries Extra */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden">
          <div className="absolute top-0 right-0 -m-4 w-24 h-24 bg-red-500/20 rounded-full blur-xl"></div>
          <p className="text-gray-400 font-medium text-sm mb-1 uppercase tracking-wider">Charges Totales</p>
          <p className="text-3xl font-bold">450 000 FCFA</p>
          <div className="mt-4 inline-flex items-center text-xs font-semibold px-2 py-1 bg-white/10 rounded-full">Dépenses opérationnelles</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden">
          <div className="absolute top-0 right-0 -m-4 w-24 h-24 bg-blue-500/20 rounded-full blur-xl"></div>
          <p className="text-gray-400 font-medium text-sm mb-1 uppercase tracking-wider">Chiffre d'Affaires</p>
          <p className="text-3xl font-bold">2 450 000 FCFA</p>
          <div className="mt-4 inline-flex items-center text-xs font-semibold px-2 py-1 bg-white/10 rounded-full">Revenus bruts générés</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-600 to-teal-800 border-none rounded-xl p-6 text-white shadow-xl shadow-emerald-900/20 relative overflow-hidden transform hover:-translate-y-1 transition duration-300">
          <div className="absolute top-0 right-0 -m-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <p className="text-emerald-100 font-medium text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
            Bénéfice Net <TrendingUp size={16}/>
          </p>
          <p className="text-4xl font-extrabold mb-1">2 000 000 FCFA</p>
          <div className="mt-3 inline-flex items-center text-xs font-semibold text-emerald-900 bg-emerald-100 px-2 py-1 rounded-full">Excellente Rentrabilité</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <Card className="lg:col-span-2 shadow-sm border-gray-200/60">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Courbe d'évolution des Ventes</h3>
          </div>
          <CardContent className="h-80 pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataSales} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{stroke: '#f3f4f6', strokeWidth: 2}}
                />
                <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={4} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8, strokeWidth: 0}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm border-gray-200/60">
          <div className="px-6 py-5 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-900">Ventes par Catégorie</h3>
          </div>
          <CardContent className="h-80 pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataCategories} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} />
                <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#0f766e" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Products Table */}
      <h3 className="text-xl font-bold text-gray-900 mb-4 mt-8">Tableau Récapitulatif Top Produits</h3>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table columns={["N°", "Nom du Produit", "Q (Init)", "QV (Vendue)", "QR (Restante)", "Statut", "Prix Unitaire", "Coût Total"]}>
          {[
            { id: 1, name: "Montre Connectée Z", q: 100, qv: 85, qr: 15, status: "Normal", price: "25 000 FCFA", total: "2 125 000 FCFA" },
            { id: 2, name: "Écouteurs sans fil Pro", q: 200, qv: 196, qr: 4, status: "Critique", price: "15 000 FCFA", total: "2 940 000 FCFA" },
            { id: 3, name: "Sac à dos Urbain", q: 50, qv: 10, qr: 40, status: "Normal", price: "12 000 FCFA", total: "120 000 FCFA" }
          ].map((item) => (
            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{item.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{item.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.q}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 font-medium">{item.qv}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{item.qr}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.qr < 5 ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
                  {item.qr < 5 ? 'Faible (< 5)' : 'Sain'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.price}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{item.total}</td>
            </tr>
          ))}
        </Table>
      </div>
    </div>
  );
};

export default Overview;
