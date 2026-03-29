import { useState } from 'react';
import { Store, CreditCard, Bell, Globe, Share2, CheckCircle, Shield, AlertCircle, RefreshCw, Zap, Server, Copy } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  // Meta Pixel States
  const [pixelStep, setPixelStep] = useState(1);
  const [pixelId, setPixelId] = useState('19283746500');

  // Switch component (Toggle)
  const Toggle = ({ defaultChecked = false, label, description }: { defaultChecked?: boolean, label: string, description: string }) => {
    const [checked, setChecked] = useState(defaultChecked);
    return (
      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition">
        <div className="flex-1 pr-6">
          <h4 className="font-bold text-gray-900 text-sm">{label}</h4>
          <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{description}</p>
        </div>
        <button 
          onClick={() => setChecked(!checked)}
          className={`w-12 h-6 rounded-full relative transition-colors duration-300 focus:outline-none ${checked ? 'bg-emerald-500' : 'bg-gray-300'}`}
        >
          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-300 ${checked ? 'translate-x-7' : 'translate-x-1 shadow-md'}`}></div>
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards] max-w-6xl mx-auto">
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Paramètres du Compte</h2>
        <p className="text-gray-500 mt-1">Gérez votre écosystème e-commerce, vos intégrations et votre souscription.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* SIDEBAR NAVIGATION */}
        <div className="md:col-span-1 space-y-2">
          {[
            { id: 'general', label: 'Général', icon: Store },
            { id: 'billing', label: 'Abonnement', icon: CreditCard },
            { id: 'meta', label: 'Meta (Pixel & API)', icon: Share2 },
            { id: 'domain', label: 'Domaine & SEO', icon: Globe },
            { id: 'notifications', label: 'Notifications', icon: Bell },
          ].map((item) => (
             <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 border border-transparent ${
                activeTab === item.id 
                  ? 'bg-emerald-50 text-emerald-700 shadow-sm border-emerald-100' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-200'
              }`}
            >
              <item.icon className="w-5 h-5"/> {item.label}
            </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <div className="md:col-span-3 space-y-6 animate-[fadeIn_0.3s_ease-out]">
          
          {/* TAB 1: GENERAL */}
          {activeTab === 'general' && (
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Informations de la Boutique</h3>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300 shadow-inner">
                  <Store className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <Button variant="outline" size="sm" className="mb-2 hover:bg-gray-50 text-gray-700">Changer le logo</Button>
                  <p className="text-xs text-gray-500 font-medium">Recommandé : PNG 500x500px, fond transparent.</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <Input label="Nom de la boutique" defaultValue="Ma Super Boutique" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Téléphone Support (WhatsApp)" defaultValue="+225 0102030405" />
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">Devise Principale</label>
                    <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 font-medium text-gray-600" disabled>
                      <option>FCFA (XOF)</option>
                    </select>
                  </div>
                </div>
                <Button className="shadow-md shadow-emerald-600/20">Sauvegarder les modifications</Button>
              </div>
            </div>
          )}

          {/* TAB 2: BILLING & SUBSCRIPTION */}
          {activeTab === 'billing' && (
            <div className="space-y-6">
              
              <div className="bg-[#0A2540] text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
                   <Shield className="w-48 h-48" />
                 </div>
                 <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <p className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-1">Plan Actuel</p>
                      <h3 className="text-3xl font-black mb-2">Kolix Empire</h3>
                      <p className="text-gray-300 text-sm max-w-md">Accès complet au Fulfillment Panafricain, Module WhatsApp, et tracking API sans limite technique.</p>
                    </div>
                    <div className="text-right">
                       <p className="text-4xl font-black tracking-tighter">37 000 <span className="text-lg text-gray-400 font-bold">F/mois</span></p>
                       <p className="text-xs text-gray-400 mt-1">Renouvellement le 15 Avril 2026</p>
                    </div>
                 </div>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                 <h3 className="text-xl font-bold text-gray-900 mb-6">Gérer le Forfait</h3>
                 
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="border border-gray-200 rounded-2xl p-6 hover:border-emerald-500 transition cursor-pointer relative group">
                       <h4 className="font-bold text-gray-900 text-lg">Starter E-com</h4>
                       <p className="text-sm text-gray-500 mt-1 mb-4">Parfait pour lancer sa première boutique mono-produit.</p>
                       <span className="text-2xl font-black text-gray-900">10 000<span className="text-sm font-bold text-gray-400"> F/mo</span></span>
                       <Button variant="outline" className="w-full mt-4 group-hover:bg-emerald-50 group-hover:text-emerald-700">Rétrograder</Button>
                    </div>

                    <div className="border-2 border-emerald-500 bg-emerald-50/30 rounded-2xl p-6 relative shadow-sm">
                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">Actuel</div>
                       <h4 className="font-bold text-gray-900 text-lg flex items-center justify-between">Empire Panafricain <Zap className="w-5 h-5 text-emerald-500"/></h4>
                       <p className="text-sm text-gray-600 mt-1 mb-4">Pour ceux qui scalent massivement (Fulfillment inclus).</p>
                       <span className="text-2xl font-black text-emerald-700">37 000<span className="text-sm font-bold text-gray-500"> F/mo</span></span>
                       <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500" onClick={() => setShowPaymentModal(true)}>Modifier le paiement</Button>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {/* TAB 3: META & PIXEL API */}
          {activeTab === 'meta' && (
            <div className="bg-blue-50/50 rounded-3xl p-6 md:p-8 border border-blue-100 shadow-sm">
               
               <div className="flex items-center gap-4 mb-8 border-b border-blue-100 pb-6">
                 <div className="w-14 h-14 bg-gradient-to-br from-[#1877F2] to-[#0A2540] rounded-2xl flex items-center justify-center shadow-lg text-white">
                   <Share2 className="w-7 h-7" />
                 </div>
                 <div>
                   <h3 className="text-2xl font-black text-gray-900 tracking-tight">CAPI & Pixel Facebook</h3>
                   <p className="text-sm text-gray-600 font-medium">Contournez iOS 14. Synchronisation Serveur (Server-Side Tracking).</p>
                 </div>
               </div>

               {/* Workflow Steps UI */}
               <div className="space-y-6">
                 
                 {/* Step 1: Pixel ID */}
                 <div className={`p-6 bg-white rounded-2xl border ${pixelStep >= 1 ? 'border-blue-200 shadow-sm' : 'border-gray-100 opacity-50'} transition-all`}>
                    <div className="flex justify-between items-center mb-4">
                       <h4 className="font-bold text-gray-900 flex items-center gap-2">
                         <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${pixelStep > 1 ? 'bg-emerald-500' : 'bg-blue-600'}`}>{pixelStep > 1 ? '✓' : '1'}</span> 
                         ID du Pixel Facebook
                       </h4>
                    </div>
                    {pixelStep === 1 ? (
                      <div className="flex gap-3">
                         <div className="flex-1 text-sm"><Input placeholder="Ex: 1234567890987654" defaultValue={pixelId} /></div>
                         <Button onClick={() => setPixelStep(2)} className="bg-blue-600 hover:bg-blue-700">Connecter</Button>
                      </div>
                    ) : (
                      <div className="text-sm font-mono bg-gray-50 border border-gray-100 p-3 rounded-lg text-gray-600 flex justify-between items-center">
                         <span>Pixel : <strong className="text-gray-900">{pixelId}</strong> connecté statiquement.</span>
                         <button onClick={() => setPixelStep(1)} className="text-blue-500 font-bold hover:underline">Modifier</button>
                      </div>
                    )}
                 </div>

                 {/* Step 2: CAPI Token */}
                 <div className={`p-6 bg-white rounded-2xl border ${pixelStep >= 2 ? 'border-blue-200 shadow-sm' : 'border-gray-100 opacity-60 pointer-events-none'} transition-all`}>
                    <div className="flex justify-between items-center mb-4">
                       <h4 className="font-bold text-gray-900 flex items-center gap-2">
                         <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${pixelStep > 2 ? 'bg-emerald-500' : 'bg-blue-600'}`}>{pixelStep > 2 ? '✓' : '2'}</span> 
                         Jeton d'accès Serveur (API Conversion)
                       </h4>
                       <Badge color="blue">Recommandé</Badge>
                    </div>
                    {pixelStep === 2 ? (
                      <>
                        <p className="text-xs text-gray-500 mb-3">Collez le long jeton généré depuis l'Event Manager de Meta.</p>
                        <div className="flex flex-col gap-3">
                           <textarea className="w-full text-sm font-mono bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-600 h-24 focus:ring-blue-500" placeholder="EAABwzLixxxx..."></textarea>
                           <Button onClick={() => setPixelStep(3)} className="bg-black hover:bg-gray-800 text-white w-fit self-end shadow-md"><Server className="w-4 h-4 mr-2"/> Activer CAPI</Button>
                        </div>
                      </>
                    ) : pixelStep > 2 ? (
                      <div className="text-sm font-mono bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-emerald-800 flex justify-between items-center">
                         <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600"/> Jeton enregistré en base de données cryptée.</span>
                      </div>
                    ) : null}
                 </div>

                 {/* Step 3: Test Routing */}
                 <div className={`p-6 bg-white rounded-2xl border ${pixelStep === 3 ? 'border-emerald-300 shadow-md ring-2 ring-emerald-500/10' : 'border-gray-100 opacity-60 pointer-events-none'} transition-all`}>
                    <div className="flex justify-between items-center mb-4">
                       <h4 className="font-bold text-gray-900 flex items-center gap-2">
                         <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-gray-400 text-white">3</span> 
                         Tests d'Événements (Ping)
                       </h4>
                    </div>
                    {pixelStep === 3 && (
                      <div className="text-center p-6 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
                         <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-3" />
                         <p className="text-sm font-bold text-gray-900">En écoute des événements Serveur...</p>
                         <p className="text-xs text-gray-500 mt-1">Ouvrez votre Landing Page Publique pour simuler un "PageReView" ou un "Purchase".</p>
                      </div>
                    )}
                 </div>

               </div>
            </div>
          )}

          {/* TAB 4: DOMAIN & SEO */}
          {activeTab === 'domain' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-2 border-b border-gray-100 pb-4">Nom de Domaine Personnalisé</h3>
                <p className="text-sm text-gray-500 mb-6">Remplacez kolix.co/p/123 par votresite.com pour plus de crédibilité.</p>
                
                <div className="flex flex-col md:flex-row gap-4 items-end">
                  <div className="flex-1 w-full"><Input label="Saisissez le nom de domaine" placeholder="Ex: www.maboutique.com" defaultValue="boutiquedusiecle.com" /></div>
                  <Button className="w-full md:w-auto bg-gray-900 text-white">Ajouter ce domaine</Button>
                </div>

                <div className="mt-8 bg-orange-50/50 border border-orange-200 rounded-xl p-6">
                   <h4 className="font-bold text-orange-900 flex items-center gap-2 mb-3 text-sm"><AlertCircle className="w-4 h-4"/> Configuration DNS Restante</h4>
                   <p className="text-xs text-orange-800 mb-4 leading-relaxed">Veuillez configurer ces enregistrements chez votre registraire (GoDaddy, Hostinger, LWS, etc.) pour certifier le domaine via Let's Encrypt (SSL).</p>
                   
                   <div className="space-y-3">
                     <div className="bg-white p-3 rounded-lg border border-orange-100 flex items-center justify-between text-sm shadow-sm">
                       <div className="flex gap-4">
                         <Badge color="gray">Type A</Badge>
                         <span className="font-bold text-gray-900">@</span>
                         <span className="font-mono text-gray-500">198.51.100.1</span>
                       </div>
                       <Copy className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-900"/>
                     </div>
                     <div className="bg-white p-3 rounded-lg border border-orange-100 flex items-center justify-between text-sm shadow-sm">
                       <div className="flex gap-4">
                         <Badge color="gray">CNAME</Badge>
                         <span className="font-bold text-gray-900">www</span>
                         <span className="font-mono text-gray-500">shops.kolix.co</span>
                       </div>
                       <Copy className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-900"/>
                     </div>
                   </div>
                   
                   <Button className="w-full mt-4 bg-orange-600 hover:bg-orange-700 text-white shadow-md shadow-orange-600/20">Vérifier la connexion DNS (Ping)</Button>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-100 pb-4">Référencement Global (SEO)</h3>
                <div className="space-y-5">
                   <Input label="Titre Méta (Meta Title)" placeholder="Ma Boutique Officielle | Produits Premium" />
                   <div>
                     <label className="text-sm font-medium text-gray-700 block mb-1">Description Méta (Visible sur Google)</label>
                     <textarea className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-3 min-h-[100px] bg-gray-50" placeholder="Le meilleur des produits importés livrés chez vous en 24H chrono. Paiement à la livraison..."></textarea>
                   </div>
                   <Button variant="outline" className="shadow-sm">Sauvegarder le SEO</Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
               <h3 className="text-xl font-bold text-gray-900 mb-2 border-b border-gray-100 pb-4">Préférences d'Alerte</h3>
               <p className="text-sm text-gray-500 mb-6">Contrôlez le silence ou le volume sonore de votre e-commerce.</p>

               <div className="space-y-3">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-700 pt-2 mb-2 ml-2">Événements de Vente</h4>
                 <Toggle 
                    label="Push : Nouvelle Commande" 
                    description="Recevez un son (+ Ka-ching) et une popup sur le navigateur à chaque vente." 
                    defaultChecked={true}
                 />
                 <Toggle 
                    label="Email : Résumé Journalier" 
                    description="Recevez un bilan chiffré chaque soir à 20h00 des commandes de la journée." 
                    defaultChecked={true}
                 />
                 
                 <h4 className="text-xs font-bold uppercase tracking-widest text-blue-700 pt-6 mb-2 ml-2">Stock & Logistique</h4>
                 <Toggle 
                    label="Alerte de Rupture imminente (WhatsApp)" 
                    description="Si un produit surveillé tombe sous QTE=5, on vous signale sur WhatsApp." 
                    defaultChecked={false}
                 />
                 
                 <h4 className="text-xs font-bold uppercase tracking-widest text-orange-700 pt-6 mb-2 ml-2">Système KOLIX</h4>
                 <Toggle 
                    label="Mises à jour Plateforme" 
                    description="Soyez averti des nouvelles fonctionnalités Kolix déployées chaque mois." 
                    defaultChecked={true}
                 />
               </div>
            </div>
          )}

        </div>
      </div>

      {/* PAYMENT MODAL POUR ABONNEMENT */}
      <Modal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        title="Paiement Sécurisé"
        description="Mise à jour de la carte bancaire facturée annuellement ou mensuellement."
        icon={<CreditCard className="w-5 h-5"/>}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowPaymentModal(false)}>Annuler et Quitter</Button>
            <Button className="bg-gray-900 text-white" onClick={() => setShowPaymentModal(false)}>Autoriser le PRMV (37 000F)</Button>
          </>
        }
      >
        <div className="space-y-5">
           <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex justify-between items-center mb-6">
             <span className="font-bold text-gray-900">Total à Prélever :</span>
             <span className="text-2xl font-black text-emerald-600">37 000 FCFA</span>
           </div>

           <Input label="Numéro de carte" placeholder="0000 0000 0000 0000" />
           
           <div className="grid grid-cols-2 gap-4">
              <Input label="Date d'expiration" placeholder="MM/AA" />
              <Input label="CVC" placeholder="123" />
           </div>

           <div className="relative pt-4">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-2 text-xs text-gray-500 uppercase font-bold tracking-widest">OU Mobile Money</span>
              </div>
           </div>

           <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Réseau (Wave, Orange, MTN...)</label>
              <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg block w-full p-2.5 font-medium text-gray-900 cursor-not-allowed" disabled>
                 <option>Wave Côte d'Ivoire (CI)</option>
              </select>
           </div>
           
           <div className="flex items-center justify-center pt-2">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><Shield className="w-3 h-3"/> Paiement crypté 256-bit</span>
           </div>
        </div>
      </Modal>

    </div>
  );
};

export default Settings;
