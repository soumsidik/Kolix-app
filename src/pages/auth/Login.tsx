import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const Login = () => {
  return (
    <div className="w-full animate-[fadeInUp_0.3s_ease-out_forwards]">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Bon retour !</h2>
        <p className="text-sm text-gray-600">Accédez à votre tableau de bord KOLIX.</p>
      </div>

      <form className="space-y-5">
        <Input label="Adresse mail*" type="email" placeholder="Entrez votre adresse mail" required />
        
        <div className="space-y-1">
          <Input label="Mot de passe*" type="password" placeholder="Entrez votre mot de passe" required />
          <div className="flex justify-end pt-1">
            <a href="#" className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 hover:underline">
              Mot de passe oublié ?
            </a>
          </div>
        </div>

        <div className="flex items-center pb-2">
          <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded" />
          <label htmlFor="remember-me" className="ml-2 block text-sm font-medium text-gray-900">Se souvenir de moi</label>
        </div>
        
        <Link to="/dashboard" className="block">
          <Button fullWidth size="lg">Se connecter</Button>
        </Link>
        

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Ou se connecter avec</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" type="button" className="flex items-center justify-center gap-2">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" /> Google
          </Button>
          <Button variant="outline" type="button" className="flex items-center justify-center gap-2">
            <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="w-4 h-4" alt="Facebook" /> Facebook
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600">
          Nouveau sur KOLIX ? <Link to="/register" className="font-bold text-emerald-600 hover:text-emerald-500 hover:underline">Créez un compte gratuit</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
