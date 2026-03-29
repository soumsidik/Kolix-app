import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute = () => {
  // For development scaffolding, we will always allow access or mock it.
  // const { isAuthenticated } = useAuth();
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
