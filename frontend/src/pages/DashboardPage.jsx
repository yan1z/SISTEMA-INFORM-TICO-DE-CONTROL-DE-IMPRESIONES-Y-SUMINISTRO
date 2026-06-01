import { ClipboardList, Printer, TriangleAlert, Wrench } from 'lucide-react';
import { DashboardCard } from '../components/dashboard/DashboardCard';
import { NotificationsPanel } from '../components/dashboard/NotificationsPanel';
import { StatsChart } from '../components/dashboard/StatsChart';
import { Loader } from '../components/ui/Loader';
import { useAsyncData } from '../hooks/useAsyncData';
import { maintenanceService } from '../services/maintenanceService';
import { printerService } from '../services/printerService';
import { reportService } from '../services/reportService';
import { supplyService } from '../services/supplyService';
import { formatNumber } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { hasRole } = useAuth();
  const { data, loading } = useAsyncData(async () => {
    const [printers, supplies, maintenance, monthly] = await Promise.all([
      printerService.list(),
      supplyService.list(),
      maintenanceService.list(),
      hasRole('administrador', 'supervisor') ? reportService.monthly({}) : Promise.resolve([])
    ]);
    return { printers, supplies, maintenance, monthly };
  }, [hasRole]);

  if (loading) return <Loader />;

  const activePrinters = data.printers.filter((printer) => printer.estado === 'activa').length;
  const lowSupplies = data.supplies.filter((supply) => supply.stock_bajo);
  const pendingMaintenance = data.maintenance.filter((item) => item.estado !== 'finalizado');
  const paperTotal = data.monthly.reduce((total, row) => total + Number(row.papel_total || 0), 0);
  const chartData = data.monthly.map((row) => ({
    name: `Imp. ${row.impresora_id}`,
    papel: Number(row.papel_total || 0)
  }));

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard title="Impresoras activas" value={activePrinters} hint="Disponibles hoy" icon={Printer} />
        <DashboardCard title="Suministros bajos" value={lowSupplies.length} hint="Requieren atención" icon={TriangleAlert} />
        <DashboardCard title="Mantenimientos pendientes" value={pendingMaintenance.length} hint="Abiertos" icon={Wrench} />
        <DashboardCard title="Consumo mensual" value={formatNumber(paperTotal)} hint="Hojas registradas" icon={ClipboardList} />
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="mb-3 text-base font-semibold">Consumo por impresora</h2>
          <StatsChart data={chartData} />
        </div>
        <div>
          <h2 className="mb-3 text-base font-semibold">Seguimiento</h2>
          <NotificationsPanel supplies={lowSupplies} maintenance={pendingMaintenance} />
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
