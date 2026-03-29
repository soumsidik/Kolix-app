import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const AuthLayout = () => {
  const location = useLocation();
  const isLogin = location.pathname.includes('login');

  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">
      {/* Left side: Form */}
      <div className="flex-1 lg:w-1/2 flex flex-col justify-center py-12 px-6 sm:px-12 lg:px-20 xl:px-24 overflow-y-auto">
        
        <div className="absolute top-6 left-6 lg:top-8 lg:left-8">
          <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-emerald-600 transition font-medium">
            <ArrowLeft className="w-5 h-5" /> Retour à l'accueil
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md mt-12 lg:mt-0">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-emerald-50">K</div>
            <span className="text-2xl font-black text-emerald-900 tracking-tight">KOLIX</span>
          </div>
          <Outlet />
        </div>
      </div>
      
      {/* Right side: Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-emerald-50 items-center justify-center p-12">
        {/* Background decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 max-w-lg text-center animate-[fadeInUp_0.8s_ease-out_forwards]">
          <img 
            src="/assets/images/auth-illustration.png" 
            alt="Kolix Auth Illustration" 
            className="w-full object-contain drop-shadow-2xl animate-[float_6s_ease-in-out_infinite] mb-12"
          />
          <h2 className="text-3xl font-extrabold text-emerald-900 mb-4">
            {isLogin ? "Heureux de vous revoir !" : "Rejoignez l'empire e-commerce."}
          </h2>
          <p className="text-lg text-emerald-700">
            {isLogin 
              ? "Accédez à de nouveaux insights exclusifs sur votre tableau de bord KOLIX aujourd'hui." 
              : "Des milliers de marchands utilisent KOLIX pour gérer et développer leur business sereinement."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
