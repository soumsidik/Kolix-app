import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';
import { Card, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { DownloadCloud, Calendar, TrendingUp, ShoppingBag, DollarSign, Users, Award, ArrowUpRight, ArrowDownRight, Target } from 'lucide-react';

const revData = [
  { name: 'Jan', revenue: 4000, previous: 2400 },
  { name: 'Fév', revenue: 3000, previous: 1398 },
  { name: 'Mar', revenue: 5000, previous: 4800 },
  { name: 'Avr', revenue: 2780, previous: 2908 },
  { name: 'Mai', revenue: 6890, previous: 4800 },
  { name: 'Juin', revenue: 8390, previous: 3800 },
];

const categoryData = [
  { name: 'Électro', act: 4500, prev: 3800 },
  { name: 'Mode', act: 2100, prev: 2500 },
  { name: 'Maison', act: 1800, prev: 1500 },
  { name: 'Beauté', act: 1200, prev: 900 },
];

const customerData = [
  { name: 'Nouveaux', value: 65, color: '#10b981' },
  { name: 'Fidèles', value: 25, color: '#0ea5e9' },
  { name: 'Inactifs', value: 10, color: '#f43f5e' },
];

const conversionData = [
  { name: 'L', rate: 2.4 },
  { name: 'M', rate: 2.8 },
  { name: 'M', rate: 3.2 },
  { name: 'J', rate: 2.9 },
  { name: 'V', rate: 4.1 },
  { name: 'S', rate: 5.5 },
  { name: 'D', rate: 4.8 },
];

const topProducts = [
  { rank: 1, name: 'Montre Connectée Z', sales: 124, revenue: '3.1M', trend: 'up' },
  { rank: 2, name: 'Écouteurs Pro', sales: 98, revenue: '1.4M', trend: 'up' },
  { rank: 3, name: 'Batterie Externe', sales: 85, revenue: '1.0M', trend: 'down' },
  { rank: 4, name: 'Sac à Dos Antivol', sales: 62, revenue: '1.5M', trend: 'up' },
  { rank: 5, name: 'Support Auto', sales: 41, revenue: '205k', trend: 'down' },
];

export const Reports = () => {
  const [period, setPeriod] = useState('30d');

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards] max-w-7xl mx-auto pb-10">
      
      {/* HEADER DIV */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Performances & Croissance</h2>
          <p className="text-gray-500 mt-1">Pilotez votre activité avec des données précises et exploitables.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
               <Calendar className="w-4 h-4" />
             </div>
             <select 
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="pl-9 pr-8 py-2 bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 shadow-sm transition outline-none"
             >
                <option value="7d">7 Derniers Jours</option>
                <option value="30d">Ce Mois</option>
                <option value="3m">3 Derniers Mois</option>
                <option value="ytd">Cette Année (YTD)</option>
                <option value="custom">Période Personnalisée</option>
             </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-transparent text-sm font-bold text-white rounded-lg hover:bg-gray-800 shadow-md transition">
            <DownloadCloud className="w-4 h-4"/> Exporter (PDF)
          </button>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
         <Card className="border-gray-100 shadow-sm relative overflow-hidden group hover:border-emerald-200 transition">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <DollarSign className="w-16 h-16" />
            </div>
            <CardContent className="p-6 relative z-10">
               <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
                    <DollarSign className="w-5 h-5"/>
                  </div>
                  <Badge color="emerald" className="flex items-center gap-1 group-hover:-translate-y-0.5 transition"><ArrowUpRight className="w-3 h-3"/> +14.2%</Badge>
               </div>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Chiffre d'Affaires</p>
               <h3 className="text-2xl font-black text-gray-900">4 850 000 F</h3>
            </CardContent>
         </Card>
         <Card className="border-gray-100 shadow-sm relative overflow-hidden group hover:border-blue-200 transition">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShoppingBag className="w-16 h-16" />
            </div>
            <CardContent className="p-6 relative z-10">
               <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
                    <ShoppingBag className="w-5 h-5"/>
                  </div>
                  <Badge color="emerald" className="flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> +5.1%</Badge>
               </div>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Commandes</p>
               <h3 className="text-2xl font-black text-gray-900">312</h3>
            </CardContent>
         </Card>
         <Card className="border-gray-100 shadow-sm relative overflow-hidden group hover:border-purple-200 transition">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Target className="w-16 h-16" />
            </div>
            <CardContent className="p-6 relative z-10">
               <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shadow-sm">
                    <Target className="w-5 h-5"/>
                  </div>
                  <Badge color="emerald" className="flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> +2.4%</Badge>
               </div>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Taux de Conversion</p>
               <h3 className="text-2xl font-black text-gray-900">4.8%</h3>
            </CardContent>
         </Card>
         <Card className="border-gray-100 shadow-sm relative overflow-hidden group hover:border-orange-200 transition">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Users className="w-16 h-16" />
            </div>
            <CardContent className="p-6 relative z-10">
               <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-sm">
                    <Users className="w-5 h-5"/>
                  </div>
                  <Badge color="red" className="flex items-center gap-1 bg-red-50 text-red-700"><ArrowDownRight className="w-3 h-3"/> -1.2%</Badge>
               </div>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Taux de Fidélisation</p>
               <h3 className="text-2xl font-black text-gray-900">24.5%</h3>
            </CardContent>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* BIG CHART: Revenue Trend vs Previous Period */}
        <Card className="lg:col-span-2 shadow-sm border-gray-200/60 flex flex-col">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
             <div className="flex items-center gap-3">
               <div>
                 <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-500"/> Tendance des Revenus</h3>
                 <p className="text-xs text-gray-500 font-medium mt-1">Comparatif Actuel vs Précédent (Milliers F)</p>
               </div>
             </div>
             <div className="flex items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1.5 text-emerald-700"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Actuel</div>
                <div className="flex items-center gap-1.5 text-gray-500"><span className="w-3 h-3 rounded-full bg-gray-300"></span> Précédent</div>
             </div>
          </div>
          <CardContent className="flex-1 min-h-[350px] pt-6 pr-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAct" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9CA3AF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#9CA3AF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} tickFormatter={(val) => `${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }} 
                  itemStyle={{ fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="previous" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPrev)" name="Période Préc." />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAct)" name="Période Actuelle" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* TOP PRODUCTS RANKING */}
        <Card className="shadow-sm border-gray-200/60 flex flex-col">
          <div className="px-6 py-5 border-b border-gray-100 bg-orange-50/30">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Award className="w-5 h-5 text-orange-500"/> Meilleurs Produits</h3>
          </div>
          <CardContent className="p-0 flex-1 flex flex-col">
            <div className="divide-y divide-gray-100 flex-1">
               {topProducts.map((prod, i) => (
                  <div key={i} className="px-6 py-4 flex items-center hover:bg-gray-50 transition cursor-default">
                     <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold mr-4 ${prod.rank <= 3 ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'}`}>
                        {prod.rank}
                     </span>
                     <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 text-sm truncate">{prod.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{prod.sales} ventes</p>
                     </div>
                     <div className="text-right ml-4">
                        <p className="font-bold text-gray-900 text-sm">{prod.revenue}</p>
                        <p className={`text-xs flex items-center justify-end font-medium mt-0.5 ${prod.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
                           {prod.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-0.5"/> : <ArrowDownRight className="w-3 h-3 mr-0.5"/>}
                           {prod.trend === 'up' ? '+12%' : '-4%'}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
            <div className="p-4 border-t border-gray-100 text-center">
               <button className="text-sm font-bold text-blue-600 hover:text-blue-700 transition">Voir tout le catalogue &rarr;</button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* BAR CHART: Category Performance */}
        <Card className="lg:col-span-1 shadow-sm border-gray-200/60 flex flex-col">
          <div className="px-6 py-5 border-b border-gray-100">
             <h3 className="text-base font-bold text-gray-900">Revenus par Catégorie</h3>
          </div>
          <CardContent className="h-[280px] pt-6 pr-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#111827', fontSize: 12, fontWeight: 600}} width={80} />
                <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="prev" name="Précédent" fill="#E5E7EB" radius={[0, 4, 4, 0]} barSize={12} />
                <Bar dataKey="act" name="Actuel" fill="#F59E0B" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

       {/* PIE CHART: Customer Retention */}
       <Card className="shadow-sm border-gray-200/60 flex flex-col">
          <div className="px-6 py-5 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-900">Cohortes & Base Clients</h3>
          </div>
          <CardContent className="flex-1 flex flex-col items-center justify-center pt-6">
            <div className="h-[180px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={customerData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={5} dataKey="value">
                    {customerData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                 <span className="text-2xl font-black text-gray-900">2.1k</span>
                 <span className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">Clients</span>
              </div>
            </div>
            <div className="w-full mt-2 grid grid-cols-3 gap-2">
              {customerData.map((d, i) => (
                <div key={i} className="text-center bg-gray-50 rounded-lg py-2">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full" style={{backgroundColor: d.color}}></span>
                    <span className="text-[10px] text-gray-600 font-bold uppercase">{d.name}</span>
                  </div>
                  <span className="font-black text-gray-900 text-sm">{d.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* BAR CHART: Conversion Rate */}
        <Card className="shadow-sm border-gray-200/60">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
             <h3 className="text-base font-bold text-gray-900">Taux de Conversion (%)</h3>
             <Badge color="blue" className="!text-xs">Hebdo</Badge>
          </div>
          <CardContent className="h-[280px] pt-6 pr-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f0f9ff'}} contentStyle={{ borderRadius: '8px', border: '1px solid #bae6fd', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="rate" name="Conversion" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

    </div>
  );
};

export default Reports;
