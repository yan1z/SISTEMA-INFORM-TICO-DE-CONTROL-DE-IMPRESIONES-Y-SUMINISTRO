export const AlertMessage = ({ children, type = 'error' }) =>
  children ? (
    <div
      className={`rounded-md border px-4 py-3 text-sm ${
        type === 'error'
          ? 'border-rose-500/30 bg-rose-500/10 text-rose-100'
          : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
      }`}
    >
      {children}
    </div>
  ) : null;
