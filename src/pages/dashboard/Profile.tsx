import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Camera, ShieldCheck, Mail, MapPin, Building, Smartphone, CreditCard, History } from 'lucide-react';

export const Profile = () => {
  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards] max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Profil Marchand</h2>
          <p className="text-gray-500 mt-1">Gérez vos informations personnelles et vos coordonnées de facturation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Colonne de gauche (Carte d'identité marchande) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-emerald-500 to-teal-400 z-0"></div>
             
             <div className="relative z-10 pt-10">
               <div className="relative w-32 h-32 mx-auto mb-4 group cursor-pointer">
                 <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white relative">
                   <img 
                     src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                     alt="Avatar Utilisateur"
                     className="w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <Camera className="w-8 h-8 text-white" />
                   </div>
                 </div>
               </div>
               
               <h3 className="text-2xl font-black text-gray-900 tracking-tight">Jean-Baptiste E-com</h3>
               <p className="text-gray-500 font-medium text-sm mt-1">Fondateur & CEO</p>

               <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl">
                 <ShieldCheck className="w-5 h-5 text-emerald-600"/>
                 <div className="text-left">
                   <p className="text-[10px] uppercase font-bold text-emerald-800 tracking-widest">Abonnement</p>
                   <p className="font-bold text-sm text-emerald-900">Kolix Empire (Pro)</p>
                 </div>
               </div>
             </div>

             <div className="mt-8 pt-6 border-t border-gray-100 space-y-4 text-left">
               <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                 <Mail className="w-4 h-4 text-gray-400" />
                 jean@kolix.co
               </div>
               <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                 <Smartphone className="w-4 h-4 text-gray-400" />
                 +225 01 02 03 04 05
               </div>
               <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                 <MapPin className="w-4 h-4 text-gray-400" />
                 Abidjan, Côte d'Ivoire
               </div>
             </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <ShieldCheck className="w-32 h-32" />
             </div>
             <div className="relative z-10">
               <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Sécurité du Compte</h3>
               <p className="text-sm text-gray-300 leading-relaxed mb-6">Votre compte est protégé par des protocoles de sécurité de haut niveau. Activez la 2FA pour doubler votre niveau de protection.</p>
               <Button className="bg-white text-gray-900 hover:bg-gray-100 w-full hover:scale-[1.02] transition-transform shadow-lg shadow-white/10">Activer l'A2F (Google Auth)</Button>
             </div>
          </div>
        </div>

        {/* Colonne de droite (Formulaires) */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-50 pb-4">
              <Building className="w-5 h-5 text-gray-400"/> Informations de Livraison (Facturation)
            </h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Input label="Prénom" defaultValue="Jean-Baptiste" />
                 <Input label="Nom de famille" defaultValue="Kouassi" />
                 <Input label="Adresse E-mail" type="email" defaultValue="jean@kolix.co" />
                 <Input label="Numéro de Téléphone" type="tel" defaultValue="+225 01 02 03 04 05" />
              </div>

              <div>
                 <Input label="Raison sociale / Nom d'entreprise (Optionnel)" defaultValue="Kolix Store SAS" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="md:col-span-2">
                   <Input label="Adresse Exacte de domiciliation" defaultValue="Cocody Angré, Rue L54" />
                 </div>
                 <div className="md:col-span-1">
                   <label className="text-sm font-medium text-gray-700 block mb-1">Ville / Pays</label>
                   <select className="bg-white border border-gray-300 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 shadow-sm font-medium">
                     <option>Abidjan, CI</option>
                     <option>Dakar, SN</option>
                     <option>Cotonou, BJ</option>
                   </select>
                 </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 px-8 py-2.5 text-base hover:-translate-y-0.5 transition-all">Sauvegarder le profil</Button>
              </div>
            </form>
          </div>

          {/* Module Abonnement & Paiement rapide (Optional) */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm relative overflow-hidden">
             
             <div className="flex justify-between flex-wrap gap-4 items-center mb-6 border-b border-gray-50 pb-4">
               <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                 <CreditCard className="w-5 h-5 text-gray-400"/> Mode de Paiement (KOLIX)
               </h3>
               <Badge color="emerald">Renouvellement automatique actif</Badge>
             </div>

             <div className="flex items-center gap-4 p-4 border border-emerald-200 bg-emerald-50/50 rounded-2xl">
                <div className="w-16 h-12 bg-[#0A2540] rounded-xl flex items-center justify-center text-white font-black italic shadow-md">VISA</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 tracking-widest text-lg">**** **** **** 4242</p>
                  <p className="text-sm text-gray-500 font-medium">Expire 12/28</p>
                </div>
                <div>
                  <Button variant="outline" size="sm" className="bg-white text-gray-700">Mettre à jour</Button>
                </div>
             </div>

             <div className="mt-6 flex flex-wrap gap-3">
               <button className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-4 py-2 rounded-lg transition">
                 <History className="w-4 h-4"/> Voir mes factures Kolix
               </button>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
