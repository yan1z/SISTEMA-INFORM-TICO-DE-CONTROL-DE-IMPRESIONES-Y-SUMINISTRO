export const Select = ({ label, error, children, ...props }) => (
  <label className="grid gap-2 text-sm text-slate-300">
    {label && <span>{label}</span>}
    <select
      className="min-h-11 rounded-md border border-slate-700 bg-slate-900 px-3 text-slate-100 outline-none transition focus:border-cyan-400"
      {...props}
    >
      {children}
    </select>
    {error && <span className="text-xs text-rose-300">{error}</span>}
  </label>
);
