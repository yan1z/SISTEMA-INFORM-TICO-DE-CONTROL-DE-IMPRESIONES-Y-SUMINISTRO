import { formatNumber } from '../../utils/formatters';

export const PrinterDetails = ({ printer }) => (
  <dl className="grid gap-3 text-sm">
    <div><dt className="text-slate-500">Nombre</dt><dd>{printer.nombre}</dd></div>
    <div><dt className="text-slate-500">Modelo</dt><dd>{printer.modelo || '-'}</dd></div>
    <div><dt className="text-slate-500">Ubicación</dt><dd>{printer.ubicacion}</dd></div>
    <div><dt className="text-slate-500">Estado</dt><dd>{printer.estado}</dd></div>
    <div><dt className="text-slate-500">Contador actual</dt><dd>{formatNumber(printer.contador_actual)}</dd></div>
  </dl>
);
