import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const Register = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Créer un compte</h2>
        <p className="text-sm text-gray-600">
          Étape {step} sur 2 : {step === 1 ? 'Vos informations personnelles' : 'Configuration de la boutique'}
        </p>
      </div>

      {step === 1 ? (
        <div className="space-y-5 animate-[fadeInUp_0.3s_ease-out_forwards]">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Prénom*" placeholder="Entrez votre prénom" required />
            <Input label="Nom*" placeholder="Entrez votre nom" required />
          </div>
          <Input label="Adresse mail*" type="email" placeholder="Entrez votre adresse mail" required />
          <Input label="Mot de passe*" type="password" placeholder="Entrez votre mot de passe" required />
          <Input label="Confirmer Mot de passe*" type="password" placeholder="Confirmer votre mot de passe" required />
          
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input id="terms" type="checkbox" className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500" required />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="terms" className="font-medium text-gray-700">
                J'accepte la <a href="#" className="text-emerald-600 hover:text-emerald-500 hover:underline">Politique de confidentialité</a> et les <a href="#" className="text-emerald-600 hover:text-emerald-500 hover:underline">Conditions d'utilisation</a>
              </label>
            </div>
          </div>
          
          <Button fullWidth size="lg" onClick={() => setStep(2)}>Suivant</Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Ou s'inscrire avec</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="flex items-center justify-center gap-2">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" /> Google
            </Button>
            <Button variant="outline" className="flex items-center justify-center gap-2">
              <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="w-4 h-4" alt="Facebook" /> Facebook
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            Vous avez déjà un compte ? <Link to="/login" className="font-bold text-emerald-600 hover:text-emerald-500 hover:underline">Connectez-vous !</Link>
          </p>
        </div>
      ) : (
        <div className="space-y-5 animate-[fadeInUp_0.3s_ease-out_forwards]">
          <Input label="Nom de la boutique*" placeholder="Entrez le nom de votre boutique" required />
          
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-700">Description de la boutique</label>
            <textarea 
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:text-sm min-h-[100px]"
              placeholder="Que vendez-vous ?"
            />
          </div>

          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-700">Devise principale*</label>
            <select className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:text-sm bg-white">
              <option value="XOF">FCFA (Franc CFA BCEAO)</option>
              <option value="XAF">FCFA (Franc CFA CEMAC)</option>
              <option value="GNF">GNF (Franc Guinéen)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>

          <div className="flex gap-4 pt-4">
            <Button variant="outline" onClick={() => setStep(1)} className="w-1/3">Retour</Button>
            <Button className="w-2/3">S'inscrire</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
