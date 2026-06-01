import { formatDate } from '../../utils/formatters';

export const MaintenanceDetails = ({ maintenance }) => (
  <dl className="grid gap-3 text-sm">
    <div><dt className="text-slate-500">Impresora</dt><dd>{maintenance.impresora?.nombre}</dd></div>
    <div><dt className="text-slate-500">Técnico</dt><dd>{maintenance.tecnico_asignado}</dd></div>
    <div><dt className="text-slate-500">Estado</dt><dd>{maintenance.estado}</dd></div>
    <div><dt className="text-slate-500">Fecha</dt><dd>{formatDate(maintenance.fecha)}</dd></div>
    <div><dt className="text-slate-500">Descripción</dt><dd>{maintenance.descripcion}</dd></div>
    <div><dt className="text-slate-500">Solución</dt><dd>{maintenance.solucion || '-'}</dd></div>
  </dl>
);
