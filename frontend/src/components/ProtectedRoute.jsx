import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader } from './ui/Loader';

const ProtectedRoute = ({ children, roles }) => {
  const { loading, isAuthenticated, hasRole } = useAuth();

  if (loading) return <Loader label="Verificando sesión..." />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !hasRole(...roles)) return <Navigate to="/dashboard" replace />;
  return children;
};

export default ProtectedRoute;
