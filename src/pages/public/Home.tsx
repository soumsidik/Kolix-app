import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, BarChart3, Package, Users, ShieldCheck, Globe } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-emerald-50">K</div>
            <span className="text-2xl font-black text-emerald-900 tracking-tight">KOLIX</span>
          </div>
          <nav className="hidden md:flex gap-8 font-medium text-gray-600">
            <a href="#features" className="hover:text-emerald-600 transition">Fonctionnalités</a>
            <a href="#pricing" className="hover:text-emerald-600 transition">Tarification</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-gray-600 font-medium hover:text-emerald-600 transition">Se connecter</Link>
            <Link to="/register">
              <Button>Créer un compte</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl opacity-50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="max-w-2xl animate-[fadeInUp_0.8s_ease-out_forwards]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold mb-6 ring-1 ring-emerald-200/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              La plateforme n°1 en Afrique
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Pilotez votre e-commerce <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                depuis un seul endroit.
              </span>
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed">
              KOLIX centralise la gestion de vos stocks, vos commandes, votre comptabilité et votre relation client. Plus d'outils dispersés, juste de la croissance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button size="lg" className="w-full sm:w-auto gap-2 group shadow-xl shadow-emerald-600/20">
                  Démarrer l'essai gratuit de 7 jours 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/50 backdrop-blur-sm">
                  Voir la démo
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-square">
              <img 
                src="/assets/images/hero.png" 
                alt="Kolix Dashboard Concept 3D" 
                className="w-full object-contain animate-[float_6s_ease-in-out_infinite] drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST/LOGOS SECTION */}
      <section className="py-10 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">Ils nous font déjà confiance</p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['SuperMarket', 'AfriShop', 'BoutiquePro', 'TechStore'].map((name, i) => (
              <div key={i} className="text-2xl font-black text-gray-800 flex items-center gap-2">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Tout ce dont vous avez besoin pour réussir.</h2>
            <p className="text-xl text-gray-500">Des outils puissants, pensés par des e-commerçants, pour les e-commerçants.</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <img 
                src="/assets/images/features.png" 
                alt="Features 3D Abstract" 
                className="w-full max-w-md mx-auto aspect-square object-contain animate-[float_6s_ease-in-out_3s_infinite] drop-shadow-xl"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              {[
                { icon: Package, title: 'Gestion de Catalogue Rapide', desc: 'Créez et organisez vos produits en quelques clics. Suivez le stock en temps réel avec des alertes automatiques.' },
                { icon: BarChart3, title: 'Suivi Financier & Comptabilité', desc: 'Calculez automatiquement votre chiffre d\'affaires, vos charges et votre bénéfice net. Aucune erreur possible.' },
                { icon: Users, title: 'CRM Intégré', desc: 'Fidélisez votre clientèle grâce à un historique d\'achat complet et menez des campagnes WhatsApp directes.' }
              ].map((f, i) => (
                 <div key={i} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                   <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                     <f.icon className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
                     <p className="text-gray-500 leading-relaxed">{f.desc}</p>
                   </div>
                 </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-[90rem] mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Une tarification simple et claire</h2>
            <p className="text-xl text-gray-500">Commencez gratuitement pendant 7 jours. Sans carte bancaire.</p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              { name: 'KOLIX START', price: '5 000', limit: '700 commandes/mois', users: '2 utilisateurs', ai: false, whatsapp: false, empire: false, popular: false },
              { name: 'KOLIX GROW', price: '10 000', limit: '1 500 commandes/mois', users: '5 utilisateurs', ai: true, whatsapp: false, empire: false, popular: true },
              { name: 'KOLIX PRO', price: '15 000', limit: 'Commandes Illimitées', users: 'Utilisateurs illimités', ai: true, whatsapp: true, empire: false, popular: false },
              { name: 'KOLIX EMPIRE', price: '25 000', prefix: 'Dès ', limit: 'Panafricain', users: 'Logistique Kolix', ai: true, whatsapp: true, empire: true, popular: false }
            ].map((plan, i) => (
              <div key={i} className={`relative p-6 lg:p-8 rounded-3xl bg-white border flex flex-col transition-transform hover:-translate-y-1 duration-300 ${plan.popular ? 'border-emerald-500 shadow-2xl shadow-emerald-900/10' : plan.empire ? 'border-gray-900 shadow-xl bg-gray-900 text-white' : 'border-gray-200 shadow-sm'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-400 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Le plus populaire
                  </div>
                )}
                {plan.empire && (
                  <Globe className="absolute top-6 right-6 w-10 h-10 text-emerald-400 opacity-20" />
                )}
                <h3 className={`text-lg font-semibold mb-2 uppercase tracking-wide ${plan.empire ? 'text-emerald-400' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className="mb-6 flex items-baseline">
                  {plan.prefix && <span className={`text-sm font-medium mr-1 ${plan.empire ? 'text-gray-400' : 'text-gray-500'}`}>{plan.prefix}</span>}
                  <span className={`text-3xl lg:text-4xl font-extrabold ${plan.empire ? 'text-white' : 'text-gray-900'}`}>{plan.price}</span>
                  <span className={`text-sm font-medium ml-1 ${plan.empire ? 'text-gray-400' : 'text-gray-500'}`}> F / mois</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1 text-sm">
                  <li className={`flex items-start gap-3 ${plan.empire ? 'text-gray-300' : 'text-gray-600'}`}>
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.empire ? 'text-emerald-400' : 'text-emerald-500'}`} />
                    <span>{plan.limit}</span>
                  </li>
                  <li className={`flex items-start gap-3 ${plan.empire ? 'text-gray-300' : 'text-gray-600'}`}>
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.empire ? 'text-emerald-400' : 'text-emerald-500'}`} />
                    <span>{plan.users}</span>
                  </li>
                  <li className={`flex items-start gap-3 ${plan.empire ? 'text-gray-300' : 'text-gray-600'}`}>
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.empire ? 'text-emerald-400' : 'text-emerald-500'}`} />
                    <span>Tous les modules inclus</span>
                  </li>
                  {plan.ai && (
                    <li className={`flex items-start gap-3 ${plan.empire ? 'text-gray-300' : 'text-gray-600'}`}>
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.empire ? 'text-emerald-400' : 'text-emerald-500'}`} />
                      <span>CRM & Kolix AI Assistant</span>
                    </li>
                  )}
                  {plan.whatsapp && (
                    <li className={`flex items-start gap-3 ${plan.empire ? 'text-gray-300' : 'text-gray-600'}`}>
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.empire ? 'text-emerald-400' : 'text-emerald-500'}`} />
                      <span>WhatsApp Marketing API</span>
                    </li>
                  )}
                  {plan.empire && (
                    <li className="flex items-start gap-3 text-white font-medium mt-6 bg-white/10 p-4 rounded-xl">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span>Fulfillment & Livraison gérés dans 9 pays africains.</span>
                    </li>
                  )}
                </ul>
                
                {plan.empire ? (
                  <Link to="/pricing">
                    <Button variant="outline" fullWidth size="lg" className="border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white bg-transparent">
                      Voir les détails
                    </Button>
                  </Link>
                ) : (
                  <Button variant={plan.popular ? 'primary' : 'outline'} fullWidth size="lg">
                    Choisir ce plan
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* FOOTER */}
      <footer className="bg-gray-900 py-12 text-center text-gray-400 border-t border-gray-800">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-xl mx-auto mb-6">K</div>
        <p>© 2026 KOLIX Inc. Tous droits réservés.</p>
        <p className="mt-2 text-sm">Simplifié pour l'Afrique. Construit pour grandir.</p>
      </footer>
    </div>
  );
};

export default Home;
