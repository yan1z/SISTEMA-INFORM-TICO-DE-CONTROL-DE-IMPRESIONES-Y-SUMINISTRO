export const NotificationsPanel = ({ supplies, maintenance }) => (
  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
    <h2 className="text-base font-semibold">Alertas operativas</h2>
    <div className="mt-4 grid gap-3">
      {supplies.slice(0, 3).map((supply) => (
        <div key={supply.id} className="rounded-md bg-amber-400/10 px-3 py-2 text-sm text-amber-100">
          Stock bajo: {supply.nombre} ({supply.cantidad})
        </div>
      ))}
      {maintenance.slice(0, 3).map((item) => (
        <div key={item.id} className="rounded-md bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
          Mantenimiento {item.estado}: {item.impresora?.nombre}
        </div>
      ))}
      {!supplies.length && !maintenance.length && <p className="text-sm text-slate-500">Sin alertas activas.</p>}
    </div>
  </div>
);
