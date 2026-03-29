import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck, Truck, Headphones, ChevronRight, Lock } from 'lucide-react';

export const ProductLanding = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formCompleted, setFormCompleted] = useState(false);

  // Simulation Product Data based on URL ID (Usually fetched from API)
  const product = {
    title: id === 'ecouteurs-pro' ? "Écouteurs Sans Fil Pro" : "Montre Connectée Z - Édition Premium",
    price: id === 'ecouteurs-pro' ? 15000 : 25000,
    oldPrice: id === 'ecouteurs-pro' ? 25000 : 35000,
    delivery: 1500,
    img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=1000",
    desc: "Découvrez notre produit phare de l'année. Un design époustouflant, des fonctionnalités premium et une durabilité exceptionnelle. Ne manquez pas cette offre limitée, le futur est à votre poignet (ou dans vos oreilles).",
    color: '#10b981' // Dynamic theme color from StoreBuilder
  };

  const total = (product.price * quantity) + product.delivery;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormCompleted(true);
    }, 1500);
  };

  if (formCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full rounded-2xl p-8 text-center shadow-2xl border border-gray-100 animate-[fadeInUp_0.5s_ease-out_forwards]">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Commande confirmée ! 🎉</h2>
          <p className="text-gray-600 mb-8">
            Merci pour votre achat. Notre équipe logistique vous contactera sous peu pour la livraison de votre <strong>{product.title}</strong>.
          </p>
          <button onClick={() => window.location.reload()} className="px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition w-full">Retour à la boutique</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 font-sans selection:bg-emerald-200">
      {/* Top Banner */}
      <div className="w-full bg-gray-900 text-white text-xs font-bold py-2 text-center uppercase tracking-widest animate-[fadeIn_0.5s_ease-out]">
        ⚡ Offre Spéciale : -30% Aujourd'hui Seulement ⚡
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">

        {/* Header Logo */}
        <div className="text-center mb-8 md:mb-12 animate-[fadeInDown_0.5s_ease-out_forwards]">
          <span className="text-3xl font-black tracking-tighter" style={{ color: product.color }}>Ma BoutiK.</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

          {/* Left: Product Visuals & Pitch */}
          <div className="space-y-8 animate-[fadeInLeft_0.5s_ease-out_forwards]">

            <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 relative group">
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black uppercase px-3 py-1.5 rounded-full z-10 shadow-lg">Promo -30%</span>
              <img src={product.img} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">{product.title}</h1>

              <div className="flex items-end gap-3">
                <span className="text-4xl md:text-5xl font-black" style={{ color: product.color }}>{product.price.toLocaleString()} F</span>
                <span className="text-xl md:text-2xl text-gray-400 font-bold line-through mb-1">{product.oldPrice.toLocaleString()} F</span>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed pt-2">
                {product.desc}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col items-center text-center shadow-sm">
                <Truck className="w-8 h-8 text-gray-900 mb-2" />
                <span className="text-xs font-bold text-gray-900 uppercase">Paiement à la<br />Livraison</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col items-center text-center shadow-sm">
                <ShieldCheck className="w-8 h-8 text-gray-900 mb-2" />
                <span className="text-xs font-bold text-gray-900 uppercase">Satisfait ou<br />Remboursé</span>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col items-center text-center shadow-sm col-span-2 md:col-span-1">
                <Headphones className="w-8 h-8 text-gray-900 mb-2" />
                <span className="text-xs font-bold text-gray-900 uppercase">Support<br />Client 24/7</span>
              </div>
            </div>

          </div>

          {/* Right: The Checkout Form (Tunnel) */}
          <div className="animate-[fadeInRight_0.6s_ease-out_forwards]">

            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-8">

              <div className="mb-8 text-center">
                <h2 className="text-2xl font-black text-gray-900">Finalisez votre commande</h2>
                <p className="text-gray-500 mt-2 text-sm">Remplissez le formulaire ci-dessous pour recevoir votre colis.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1 block">Prénom *</label>
                    <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3.5 transition" placeholder="Votre prénom" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1 block">Nom *</label>
                    <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3.5 transition" placeholder="Votre nom" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1 block">Téléphone *</label>
                  <input required type="tel" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3.5 transition font-mono" placeholder="Ex: 01 02 03 04 05" />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1 block">Lieu de livraison *</label>
                  <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3.5 transition font-mono" placeholder="Ex: Abidjan" />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1 block">Signaler quelque chose ? (optionnel)</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3.5 transition font-mono" placeholder="Livrez moi demain si possible" />
                </div>


                <div className="pt-4 pb-2">
                  <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-2 block">Quantité</label>
                  <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl border border-gray-200 w-fit">
                    <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-lg bg-white text-gray-900 font-black shadow-sm flex items-center justify-center hover:bg-gray-100">-</button>
                    <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                    <button type="button" onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-lg bg-white text-gray-900 font-black shadow-sm flex items-center justify-center hover:bg-gray-100">+</button>
                  </div>
                </div>

                {/* Order Recap */}
                <div className="bg-gray-50 rounded-2xl p-5 mt-6 border border-gray-100 space-y-3">
                  <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                    <span>Article ({quantity}x)</span>
                    <span>{(product.price * quantity).toLocaleString()} F</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                    <span>Livraison</span>
                    <span>{product.delivery.toLocaleString()} F</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Total à payer</span>
                    <span className="text-2xl font-black text-gray-900">{total.toLocaleString()} FCFA</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-white font-bold text-lg p-5 rounded-2xl shadow-lg hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                  style={{ backgroundColor: product.color, boxShadow: `0 10px 25px -5px ${product.color}60` }}
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>Commander Maintenant <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 mt-4">
                  <Lock className="w-3 h-3" /> Vos informations sont sécurisées.
                </div>

              </form>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductLanding;
