import { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, LogOut, Settings, Store } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    // In a real app, clear auth store/tokens here
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="flex items-center justify-between px-6 h-16">
        {/* Search */}
        <div className="flex-1 flex">
          <form className="w-full max-w-md flex md:ml-0" action="#" method="GET">
            <label htmlFor="search-field" className="sr-only">Rechercher</label>
            <div className="relative w-full text-gray-400 focus-within:text-emerald-600">
              <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <input
                id="search-field"
                className="block w-full h-full pl-8 pr-3 py-2 border-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-0 focus:border-transparent sm:text-sm bg-transparent transition-colors"
                placeholder="Rechercher des produits, commandes..."
                type="search"
                name="search"
              />
            </div>
          </form>
        </div>

        {/* Right side items */}
        <div className="ml-4 flex items-center space-x-5">
          {/* Critical Stock Alert Simulation */}
          <span className="hidden sm:inline-flex items-center rounded-md bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 ring-1 ring-inset ring-red-600/10 cursor-pointer hover:bg-red-100 transition">
            Stock Faible: 2 produits
          </span>

          <button
            type="button"
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition relative focus:outline-none"
          >
            <span className="sr-only">Voir les notifications</span>
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span className="absolute top-1 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center focus:outline-none"
            >
               <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-[2px] shadow-sm hover:scale-105 transition-transform duration-200">
                 <div className="w-full h-full rounded-full border-2 border-white bg-white overflow-hidden">
                   <img 
                     src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                     alt="Avatar Utilisateur"
                     className="w-full h-full object-cover"
                   />
                 </div>
               </div>
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 py-2 z-50 animate-[fadeInDown_0.2s_ease-out]">
                <div className="px-4 py-3 border-b border-gray-100 mb-1">
                   <p className="text-sm font-bold text-gray-900 leading-none">Jean-Baptiste E-com</p>
                   <p className="text-xs text-gray-500 mt-1 font-medium truncate">jean@kolix.co</p>
                   <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Kolix Empire (Pro)</span>
                </div>

                <div className="px-2 py-1 space-y-1">
                  <Link 
                    to="/dashboard/profile"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors group font-medium"
                  >
                    <User className="w-4 h-4 mr-3 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                    Mon Profil
                  </Link>

                  <Link 
                    to="/dashboard/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors group font-medium"
                  >
                    <Store className="w-4 h-4 mr-3 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                    Ma Boutique Kolix
                  </Link>

                  <Link 
                    to="/dashboard/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-colors group font-medium"
                  >
                    <Settings className="w-4 h-4 mr-3 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                    Paramètres
                  </Link>
                </div>

                <div className="px-2 pt-1 mt-1 border-t border-gray-100">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors group"
                  >
                    <LogOut className="w-4 h-4 mr-3 text-red-400 group-hover:text-red-500 transition-colors" />
                    Se déconnecter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
