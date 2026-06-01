export const DashboardCard = ({ title, value, hint, icon: Icon }) => (
  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-400">{title}</span>
      <Icon size={18} className="text-cyan-300" />
    </div>
    <div className="mt-4 text-3xl font-semibold">{value}</div>
    <div className="mt-1 text-sm text-slate-500">{hint}</div>
  </div>
);
