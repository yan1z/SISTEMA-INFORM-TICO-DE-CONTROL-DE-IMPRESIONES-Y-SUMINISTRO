import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="flex min-h-20 items-center justify-between border-b border-slate-800 px-4 md:px-6">
      <div>
        <p className="text-xs uppercase text-slate-500">Sistema informático</p>
        <h1 className="text-lg font-semibold">Control de impresiones y suministros</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <div className="text-sm font-medium">{user?.nombre}</div>
          <div className="text-xs capitalize text-slate-500">{user?.rol}</div>
        </div>
        <Button variant="secondary" onClick={logout} title="Cerrar sesión">
          <LogOut size={18} />
        </Button>
      </div>
    </header>
  );
};
