import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { Loader } from '../components/ui/Loader';
import { Table } from '../components/ui/Table';
import { useAsyncData } from '../hooks/useAsyncData';
import { reportService } from '../services/reportService';

const ReportsPage = () => {
  const { data, loading } = useAsyncData(async () => {
    const [monthly, toner, projections] = await Promise.all([
      reportService.monthly({}),
      reportService.tonerPerformance(),
      reportService.projections()
    ]);
    return { monthly, toner, projections };
  }, []);

  const tonerData = useMemo(
    () =>
      data.toner?.map((row) => ({
        impresora: `Imp. ${row.impresora_id}`,
        cambios: Number(row.cambios_toner || 0)
      })) || [],
    [data.toner]
  );

  if (loading) return <Loader />;

  return (
    <div className="grid gap-6">
      <section className="grid gap-6 xl:grid-cols-2">
        <div>
          <h2 className="mb-3 text-base font-semibold">Consumo mensual</h2>
          <Table
            columns={[
              { key: 'impresora_id', label: 'Impresora' },
              { key: 'papel_total', label: 'Papel total' },
              { key: 'contador_minimo', label: 'Contador mínimo' },
              { key: 'contador_maximo', label: 'Contador máximo' }
            ]}
            rows={data.monthly}
          />
        </div>
        <div>
          <h2 className="mb-3 text-base font-semibold">Rendimiento de tóner</h2>
          <div className="h-80 rounded-lg border border-slate-800 bg-slate-950/70 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tonerData}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                <XAxis dataKey="impresora" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid #334155' }} />
                <Bar dataKey="cambios" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-base font-semibold">Proyección de pedidos</h2>
        <Table
          columns={[
            { key: 'nombre', label: 'Suministro' },
            { key: 'cantidad_actual', label: 'Cantidad actual' },
            { key: 'consumo_30_dias', label: 'Consumo 30 días' },
            { key: 'dias_restantes_estimados', label: 'Días restantes' },
            { key: 'cantidad_sugerida_pedido', label: 'Pedido sugerido' },
            { key: 'requiere_pedido', label: 'Requiere pedido', render: (row) => (row.requiere_pedido ? 'Sí' : 'No') }
          ]}
          rows={data.projections}
        />
      </section>
    </div>
  );
};

export default ReportsPage;
