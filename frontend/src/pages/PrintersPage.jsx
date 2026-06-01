import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PrinterForm } from '../components/forms/PrinterForm';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Loader } from '../components/ui/Loader';
import { Modal } from '../components/ui/Modal';
import { Pagination } from '../components/ui/Pagination';
import { SearchInput } from '../components/ui/SearchInput';
import { Table } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { useToast } from '../context/ToastContext';
import { useAsyncData } from '../hooks/useAsyncData';
import { printerService } from '../services/printerService';
import { normalizeApiError, formatNumber } from '../utils/formatters';
import { PrinterDetails } from '../components/details/PrinterDetails';

const pageSize = 6;

const PrintersPage = () => {
  const { push } = useToast();
  const { data, loading, refresh } = useAsyncData(printerService.list, []);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(
    () =>
      data.filter((printer) =>
        [printer.nombre, printer.modelo, printer.ubicacion].some((value) =>
          value?.toLowerCase().includes(query.toLowerCase())
        )
      ),
    [data, query]
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const save = async (values) => {
    try {
      if (editing?.id) {
        await printerService.update(editing.id, values);
        push('Impresora actualizada.');
      } else {
        await printerService.create(values);
        push('Impresora creada.');
      }
      setEditing(null);
      refresh();
    } catch (error) {
      push(normalizeApiError(error), 'error');
    }
  };

  const remove = async () => {
    try {
      await printerService.remove(deleting.id);
      push('Impresora eliminada.');
      setDeleting(null);
      refresh();
    } catch (error) {
      push(normalizeApiError(error), 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <SearchInput value={query} onChange={setQuery} placeholder="Buscar impresoras..." />
        <Button onClick={() => setEditing({})}>
          <Plus size={18} />
          Nueva impresora
        </Button>
      </div>
      <Table
        columns={[
          { key: 'nombre', label: 'Nombre' },
          { key: 'modelo', label: 'Modelo' },
          { key: 'ubicacion', label: 'Ubicación' },
          { key: 'estado', label: 'Estado' },
          { key: 'contador_actual', label: 'Contador', render: (row) => formatNumber(row.contador_actual) }
        ]}
        rows={rows}
        renderActions={(row) => (
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setViewing(row)} title="Ver">
              <Eye size={16} />
            </Button>
            <Button variant="ghost" onClick={() => setEditing(row)} title="Editar">
              <Pencil size={16} />
            </Button>
            <Button variant="ghost" onClick={() => setDeleting(row)} title="Eliminar">
              <Trash2 size={16} />
            </Button>
          </div>
        )}
      />
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      <Modal open={Boolean(editing)} title={editing?.id ? 'Editar impresora' : 'Nueva impresora'} onClose={() => setEditing(null)}>
        <PrinterForm initialValues={editing?.id ? editing : undefined} onSubmit={save} submitLabel={editing?.id ? 'Actualizar' : 'Crear'} />
      </Modal>
      <Modal open={Boolean(viewing)} title="Detalle de impresora" onClose={() => setViewing(null)}>
        {viewing && <PrinterDetails printer={viewing} />}
      </Modal>
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Eliminar impresora"
        message={`Se eliminará ${deleting?.nombre || 'la impresora seleccionada'}.`}
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
};

export default PrintersPage;
