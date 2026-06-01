export const Loader = ({ label = 'Cargando...' }) => (
  <div className="flex items-center justify-center gap-3 py-8 text-slate-400">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-cyan-300" />
    <span>{label}</span>
  </div>
);
