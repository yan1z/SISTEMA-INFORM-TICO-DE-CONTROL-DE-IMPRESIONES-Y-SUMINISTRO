import { Eye, Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { MaintenanceForm } from '../components/forms/MaintenanceForm';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import { useToast } from '../context/ToastContext';
import { useAsyncData } from '../hooks/useAsyncData';
import { maintenanceService } from '../services/maintenanceService';
import { printerService } from '../services/printerService';
import { formatDate, normalizeApiError } from '../utils/formatters';
import { MaintenanceDetails } from '../components/details/MaintenanceDetails';

const MaintenancePage = () => {
  const { push } = useToast();
  const { data, loading, refresh } = useAsyncData(async () => {
    const [maintenance, printers] = await Promise.all([maintenanceService.list(), printerService.list()]);
    return { maintenance, printers };
  }, []);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  const save = async (values) => {
    try {
      if (editing?.id) {
        await maintenanceService.update(editing.id, values);
        push('Mantenimiento actualizado.');
      } else {
        await maintenanceService.create(values);
        push('Mantenimiento creado.');
      }
      setEditing(null);
      refresh();
    } catch (error) {
      push(normalizeApiError(error), 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="grid gap-5">
      <div className="flex justify-end">
        <Button onClick={() => setEditing({})}>
          <Plus size={18} />
          Nuevo mantenimiento
        </Button>
      </div>
      <Table
        columns={[
          { key: 'impresora', label: 'Impresora', render: (row) => row.impresora?.nombre },
          { key: 'tecnico_asignado', label: 'Técnico' },
          { key: 'estado', label: 'Estado' },
          { key: 'fecha', label: 'Fecha', render: (row) => formatDate(row.fecha) }
        ]}
        rows={data.maintenance}
        renderActions={(row) => (
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setViewing(row)} title="Ver">
              <Eye size={16} />
            </Button>
            <Button variant="ghost" onClick={() => setEditing(row)} title="Editar">
              <Pencil size={16} />
            </Button>
          </div>
        )}
      />
      <Modal open={Boolean(editing)} title={editing?.id ? 'Editar mantenimiento' : 'Nuevo mantenimiento'} onClose={() => setEditing(null)}>
        <MaintenanceForm printers={data.printers} initialValues={editing?.id ? editing : undefined} onSubmit={save} submitLabel={editing?.id ? 'Actualizar' : 'Crear'} />
      </Modal>
      <Modal open={Boolean(viewing)} title="Detalle técnico" onClose={() => setViewing(null)}>
        {viewing && <MaintenanceDetails maintenance={viewing} />}
      </Modal>
    </div>
  );
};

export default MaintenancePage;
