import {
  BarChart3,
  ClipboardList,
  Gauge,
  Menu,
  Printer,
  Settings2,
  Wrench
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: Gauge, roles: ['administrador', 'supervisor', 'operario', 'tecnico'] },
  { to: '/printers', label: 'Impresoras', icon: Printer, roles: ['administrador', 'supervisor', 'operario', 'tecnico'] },
  { to: '/supplies', label: 'Suministros', icon: Settings2, roles: ['administrador', 'supervisor', 'operario'] },
  { to: '/maintenance', label: 'Mantenimientos', icon: Wrench, roles: ['administrador', 'supervisor', 'tecnico'] },
  { to: '/daily-records', label: 'Registro diario', icon: ClipboardList, roles: ['administrador', 'supervisor', 'operario'] },
  { to: '/reports', label: 'Reportes', icon: BarChart3, roles: ['administrador', 'supervisor'] }
];

export const Sidebar = ({ collapsed, onToggle }) => {
  const { user } = useAuth();
  const visibleItems = navItems.filter((item) => item.roles.includes(user?.rol));

  return (
    <aside className={`border-r border-slate-800 bg-slate-950/85 transition-all ${collapsed ? 'w-20' : 'w-72'}`}>
      <div className="flex h-20 items-center justify-between border-b border-slate-800 px-4">
        {!collapsed && (
          <div>
            <div className="text-sm font-semibold text-cyan-300">SICIS</div>
            <div className="text-xs text-slate-500">Control operativo</div>
          </div>
        )}
        <button onClick={onToggle} className="rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
          <Menu size={20} />
        </button>
      </div>
      <nav className="grid gap-1 p-3">
        {visibleItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition ${
                isActive ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:bg-slate-900'
              }`
            }
          >
            <Icon size={18} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
