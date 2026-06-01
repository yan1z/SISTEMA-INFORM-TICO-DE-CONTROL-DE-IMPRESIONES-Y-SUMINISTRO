import { Search } from 'lucide-react';

export const SearchInput = ({ value, onChange, placeholder = 'Buscar...' }) => (
  <label className="relative block">
    <Search className="pointer-events-none absolute left-3 top-3 text-slate-500" size={18} />
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="min-h-11 w-full rounded-md border border-slate-700 bg-slate-900 pl-10 pr-3 text-slate-100 outline-none transition focus:border-cyan-400"
    />
  </label>
);
