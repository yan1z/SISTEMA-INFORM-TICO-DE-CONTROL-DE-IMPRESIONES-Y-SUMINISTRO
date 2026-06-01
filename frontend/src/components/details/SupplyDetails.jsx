import { formatDate } from '../../utils/formatters';

export const SupplyDetails = ({ supply }) => (
  <dl className="grid gap-3 text-sm">
    <div><dt className="text-slate-500">Nombre</dt><dd>{supply.nombre}</dd></div>
    <div><dt className="text-slate-500">Tipo</dt><dd>{supply.tipo}</dd></div>
    <div><dt className="text-slate-500">Cantidad</dt><dd>{supply.cantidad}</dd></div>
    <div><dt className="text-slate-500">Stock mínimo / máximo</dt><dd>{supply.stock_minimo} / {supply.stock_maximo}</dd></div>
    <div><dt className="text-slate-500">Código</dt><dd>{supply.codigo_unico}</dd></div>
    <div><dt className="text-slate-500">Fecha de ingreso</dt><dd>{formatDate(supply.fecha_ingreso)}</dd></div>
  </dl>
);
