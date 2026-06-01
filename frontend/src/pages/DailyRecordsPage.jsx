import { Plus } from 'lucide-react';
import { useState } from 'react';
import { DailyRecordForm } from '../components/forms/DailyRecordForm';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import { useToast } from '../context/ToastContext';
import { useAsyncData } from '../hooks/useAsyncData';
import { dailyRecordService } from '../services/dailyRecordService';
import { printerService } from '../services/printerService';
import { formatDate, formatNumber, normalizeApiError } from '../utils/formatters';

const DailyRecordsPage = () => {
  const { push } = useToast();
  const { data, loading, refresh } = useAsyncData(async () => {
    const [records, printers] = await Promise.all([dailyRecordService.list(), printerService.list()]);
    return { records, printers };
  }, []);
  const [open, setOpen] = useState(false);

  const save = async (values) => {
    try {
      await dailyRecordService.create(values);
      push('Registro diario creado.');
      setOpen(false);
      refresh();
    } catch (error) {
      push(normalizeApiError(error), 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="grid gap-5">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>
          <Plus size={18} />
          Nuevo registro
        </Button>
      </div>
      <Table
        columns={[
          { key: 'impresora', label: 'Impresora', render: (row) => row.impresora?.nombre },
          { key: 'contador', label: 'Contador', render: (row) => formatNumber(row.contador) },
          { key: 'cantidad_papel', label: 'Papel' },
          { key: 'cambio_toner', label: 'Tóner', render: (row) => (row.cambio_toner ? 'Sí' : 'No') },
          { key: 'fecha', label: 'Fecha', render: (row) => formatDate(row.fecha) },
          { key: 'usuario', label: 'Usuario', render: (row) => row.usuario?.nombre }
        ]}
        rows={data.records}
      />
      <Modal open={open} title="Nuevo registro diario" onClose={() => setOpen(false)}>
        <DailyRecordForm printers={data.printers} onSubmit={save} />
      </Modal>
    </div>
  );
};

export default DailyRecordsPage;
