import { Link, useLocation } from 'react-router-dom';
import { Home, Package, ShoppingCart, BarChart2, Users, Settings, MessageSquare, CreditCard, Shield, Store } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Accueil', href: '/dashboard', icon: Home },
    { name: 'Boutique', href: '/dashboard/store', icon: Store },
    { name: 'Produits', href: '/dashboard/products', icon: Package },
    { name: 'Commandes', href: '/dashboard/orders', icon: ShoppingCart },
    { name: 'Comptabilité', href: '/dashboard/accounting/stock', icon: CreditCard },
    { name: 'Clients', href: '/dashboard/crm', icon: Users },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart2 },
    { name: 'Équipe', href: '/dashboard/users', icon: Shield },
    { name: 'WhatsApp', href: '/dashboard/whatsapp', icon: MessageSquare },
    { name: 'Kolix AI', href: '/dashboard/ai', icon: MessageSquare },
    { name: 'Paramètres', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="flex items-center justify-center h-16 border-b border-gray-200">
        <span className="text-2xl font-bold text-emerald-600">KOLIX</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        <nav className="px-4 mt-6 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href) && 
              (item.href !== '/dashboard' || location.pathname === '/dashboard');
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-5 w-5 ${
                    isActive ? 'text-emerald-500' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
              K
            </div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">Utilisateur Kolix</p>
            <p className="text-xs font-medium text-gray-500">Plan Pro</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
