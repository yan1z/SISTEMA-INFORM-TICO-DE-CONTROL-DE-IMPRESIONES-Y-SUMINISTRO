import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';
import { AlertMessage } from '../components/ui/AlertMessage';
import { useAuth } from '../context/AuthContext';
import loginBackdrop from '../assets/login-print-room.png';
import { normalizeApiError } from '../utils/formatters';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to={user?.redirectTo || '/dashboard'} replace />;

  const handleSubmit = async (values) => {
    setLoading(true);
    setError('');
    try {
      const data = await login(values);
      navigate(data.redirectTo || '/dashboard', { replace: true });
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={loginBackdrop} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-slate-950/70" />
      <div className="relative grid min-h-screen items-center p-4 md:p-8">
        <section className="w-full max-w-md rounded-lg border border-white/10 bg-slate-950/80 p-6 shadow-2xl backdrop-blur md:p-8">
          <div className="mb-6">
            <p className="text-sm font-medium text-cyan-300">SICIS</p>
            <h1 className="mt-2 text-2xl font-semibold">Control de impresiones y suministros</h1>
            <p className="mt-2 text-sm text-slate-400">Acceso seguro al panel operativo.</p>
          </div>
          <div className="grid gap-4">
            <AlertMessage>{error}</AlertMessage>
            <LoginForm onSubmit={handleSubmit} loading={loading} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
