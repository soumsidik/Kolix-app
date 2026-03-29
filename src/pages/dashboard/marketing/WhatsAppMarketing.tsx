import { useState } from 'react';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { MessageCircle, Users, Calendar, Send, Image as ImageIcon } from 'lucide-react';

export const WhatsAppMarketing = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out_forwards] max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
            WhatsApp Marketing <Badge color="gray">Kolix Pro</Badge>
          </h2>
          <p className="text-gray-500 mt-1">Créez et envoyez des campagnes promotionnelles directement sur WhatsApp.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          {step === 2 && <Button variant="outline" onClick={() => setStep(1)}>Retour</Button>}
          {step === 1 ? (
             <Button onClick={() => setStep(2)}>Suivant : Éditer le message</Button>
          ) : (
             <Button className="bg-emerald-600 hover:bg-emerald-500"><Send className="w-4 h-4 mr-2"/> Planifier l'envoi</Button>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Colonne Principale */}
        <div className="lg:col-span-2 space-y-6">
          
          {step === 1 ? (
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm animate-[fadeIn_0.3s_ease-out]">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flexItems-center gap-2 border-b border-gray-100 pb-4">
                <Users className="w-5 h-5 text-emerald-600"/> Ciblage de l'audience
              </h3>
              
              <div className="space-y-4">
                {[
                  { title: "Tous les clients", desc: "Envoyer à l'intégralité de votre base de données CRM", count: "142 contacts" },
                  { title: "Nouveaux clients (1 mois)", desc: "Clients ayant commandé récemment", count: "35 contacts" },
                  { title: "Relance Abandons", desc: "Clients ayant commencé une commande sans finaliser", count: "12 contacts" },
                  { title: "Clients VIP Fidèles", desc: "Clients ayant commandé plus de 3 fois", count: "48 contacts" },
                ].map((target, i) => (
                  <label key={i} className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/50 transition relative">
                    <input type="radio" name="audience" className="w-5 h-5 text-emerald-600 focus:ring-emerald-500 mt-1" defaultChecked={i===0} />
                    <div className="flex-1">
                       <h4 className="font-bold text-gray-900">{target.title}</h4>
                       <p className="text-sm text-gray-500 leading-relaxed mt-1">{target.desc}</p>
                    </div>
                    <Badge color="emerald" className="absolute right-4 top-4">{target.count}</Badge>
                  </label>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm animate-[fadeIn_0.3s_ease-out]">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flexItems-center gap-2 border-b border-gray-100 pb-4">
                <MessageCircle className="w-5 h-5 text-emerald-600"/> Composition du message
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Variables personnalisées (Cliquez pour ajouter)</label>
                  <div className="flex gap-2 mb-2">
                    <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded cursor-pointer border border-emerald-200 hover:bg-emerald-100">{'{Prénom}'}</span>
                    <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded cursor-pointer border border-emerald-200 hover:bg-emerald-100">{'{Dernier_Achat}'}</span>
                    <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded cursor-pointer border border-emerald-200 hover:bg-emerald-100">{'{Lien_Boutique}'}</span>
                  </div>
                  <textarea 
                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border p-4 min-h-[160px] bg-gray-50" 
                    defaultValue="Bonjour {Prénom}, 🌟&#10;&#10;Découvrez notre nouvelle collection d'écouteurs sans fil avec -20% de réduction immédiate !&#10;&#10;Cliquez ici pour en profiter : {Lien_Boutique}"
                  />
                  <p className="text-xs text-gray-400 text-right mt-1">Caractères: 154 / 1000</p>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer group flex flex-col items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-gray-400 mb-2 group-hover:text-emerald-500 transition" />
                  <p className="text-sm font-medium text-gray-900">Joindre une image promo (.jpg, .png)</p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <label className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-gray-500" /> Planifier l'envoi
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="date" className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 bg-white" />
                    <input type="time" className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 bg-white" defaultValue="10:00" />
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Colonne Aperçu */}
        <div className="lg:col-span-1">
          <div className="bg-[#EFEAE2] rounded-[2rem] p-4 border-[8px] border-gray-900 shadow-2xl relative max-w-[320px] mx-auto sticky top-24">
            {/* Encoche */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-xl border-x-[8px] border-b-[8px] border-gray-900 z-10"></div>
            
            <div className="bg-[#075e54] text-white p-3 rounded-t-2xl flex items-center gap-3 pt-6 relative z-0">
               <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold text-xs">K</div>
               <div>
                  <h4 className="font-bold text-sm">Kolix Boutique</h4>
                  <p className="text-[10px] text-emerald-100">En ligne</p>
               </div>
            </div>

            <div className="min-h-[350px] bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-cover bg-center p-3 flex flex-col pt-6 pb-12 gap-2 relative">
               
               <div className="text-center mb-4">
                 <span className="bg-[#E1F3FB] text-gray-500 text-[10px] px-2 py-1 rounded-lg shadow-sm">Aujourd'hui</span>
               </div>

               <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-[85%] text-[13px] leading-relaxed relative">
                 Bonjour <strong className="text-emerald-600">Jean</strong>, 🌟<br/><br/>
                 Découvrez notre nouvelle collection d'écouteurs sans fil avec -20% de réduction immédiate !<br/><br/>
                 Cliquez ici pour en profiter : <strong className="text-blue-500">https://laboutique.kolix.co</strong>
                 
                 <span className="text-[10px] text-gray-400 absolute bottom-1 right-2">10:00</span>
               </div>
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-full flex items-center p-2 shadow-sm">
               <div className="flex-1 text-gray-400 text-xs pl-2">Message...</div>
               <div className="w-8 h-8 rounded-full bg-[#128C7E] flex items-center justify-center ml-2 text-white">
                 <Send className="w-4 h-4 ml-1" />
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WhatsAppMarketing;
