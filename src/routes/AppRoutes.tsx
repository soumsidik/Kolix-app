import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import AuthLayout from '../components/layout/AuthLayout';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import Home from '../pages/public/Home';
import Pricing from '../pages/public/Pricing';
import ProductLanding from '../pages/public/ProductLanding';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Dashboard Pages
import Overview from '../pages/dashboard/Overview';
import StoreBuilder from '../pages/dashboard/store/StoreBuilder';
import ProductList from '../pages/dashboard/catalog/ProductList';
import OrderList from '../pages/dashboard/sales/OrderList';
import AccountingTabs from '../pages/dashboard/accounting/AccountingTabs';
import Customers from '../pages/dashboard/crm/Customers';
import Reports from '../pages/dashboard/analytics/Reports';
import TeamManagement from '../pages/dashboard/users/TeamManagement';
import Profile from '../pages/dashboard/Profile';
import KolixAICenter from '../pages/dashboard/ai/KolixAICenter';
import Settings from '../pages/dashboard/Settings';
import WhatsAppMarketing from '../pages/dashboard/marketing/WhatsAppMarketing';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/p/:id" element={<ProductLanding />} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Dashboard Routes (Protected) */}
        <Route path="/dashboard" element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<Overview />} />

            {/* Store (Boutique) */}
            <Route path="store" element={<StoreBuilder />} />

            {/* Catalog */}
            <Route path="products" element={<ProductList />} />

            {/* Sales */}
            <Route path="orders" element={<OrderList />} />

            {/* Accounting */}
            <Route path="accounting/*" element={<AccountingTabs />} />

            {/* CRM */}
            <Route path="crm" element={<Customers />} />

            {/* Analytics */}
            <Route path="analytics" element={<Reports />} />

            {/* AI */}
            <Route path="ai" element={<KolixAICenter />} />

            {/* Marketing */}
            <Route path="whatsapp" element={<WhatsAppMarketing />} />

            {/* Team */}
            <Route path="users" element={<TeamManagement />} />

            {/* Profile */}
            <Route path="profile" element={<Profile />} />

            {/* Settings */}
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
