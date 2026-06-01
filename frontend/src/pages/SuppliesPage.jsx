import { ArrowDownUp, Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MovementForm } from '../components/forms/MovementForm';
import { SupplyForm } from '../components/forms/SupplyForm';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Loader } from '../components/ui/Loader';
import { Modal } from '../components/ui/Modal';
import { SearchInput } from '../components/ui/SearchInput';
import { Table } from '../components/ui/Table';
import { useToast } from '../context/ToastContext';
import { useAsyncData } from '../hooks/useAsyncData';
import { supplyService } from '../services/supplyService';
import { normalizeApiError } from '../utils/formatters';
import { SupplyDetails } from '../components/details/SupplyDetails';

const SuppliesPage = () => {
  const { push } = useToast();
  const { data, loading, refresh } = useAsyncData(supplyService.list, []);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [moving, setMoving] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(
    () =>
      data.filter((supply) =>
        [supply.nombre, supply.tipo, supply.codigo_unico].some((value) =>
          value?.toLowerCase().includes(query.toLowerCase())
        )
      ),
    [data, query]
  );

  const save = async (values) => {
    try {
      if (editing?.id) {
        await supplyService.update(editing.id, values);
        push('Suministro actualizado.');
      } else {
        await supplyService.create(values);
        push('Suministro creado.');
      }
      setEditing(null);
      refresh();
    } catch (error) {
      push(normalizeApiError(error), 'error');
    }
  };

  const movement = async (values) => {
    try {
      await supplyService.movement(moving.id, values);
      push('Movimiento registrado.');
      setMoving(null);
      refresh();
    } catch (error) {
      push(normalizeApiError(error), 'error');
    }
  };

  const remove = async () => {
    try {
      await supplyService.remove(deleting.id);
      push('Suministro eliminado.');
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
        <SearchInput value={query} onChange={setQuery} placeholder="Buscar por nombre, tipo o código..." />
        <Button onClick={() => setEditing({})}>
          <Plus size={18} />
          Nuevo suministro
        </Button>
      </div>
      <Table
        columns={[
          { key: 'nombre', label: 'Nombre' },
          { key: 'tipo', label: 'Tipo' },
          { key: 'cantidad', label: 'Cantidad' },
          {
            key: 'stock_bajo',
            label: 'Estado',
            render: (row) => (
              <span className={`rounded-full px-2 py-1 text-xs ${row.stock_bajo ? 'bg-amber-400/15 text-amber-200' : 'bg-emerald-400/15 text-emerald-200'}`}>
                {row.stock_bajo ? 'Stock bajo' : 'Normal'}
              </span>
            )
          },
          { key: 'codigo_unico', label: 'Código' }
        ]}
        rows={filtered}
        renderActions={(row) => (
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setViewing(row)} title="Ver">
              <Eye size={16} />
            </Button>
            <Button variant="ghost" onClick={() => setMoving(row)} title="Movimiento">
              <ArrowDownUp size={16} />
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
      <Modal open={Boolean(editing)} title={editing?.id ? 'Editar suministro' : 'Nuevo suministro'} onClose={() => setEditing(null)}>
        <SupplyForm initialValues={editing?.id ? editing : undefined} onSubmit={save} submitLabel={editing?.id ? 'Actualizar' : 'Crear'} />
      </Modal>
      <Modal open={Boolean(moving)} title={`Movimiento: ${moving?.nombre || ''}`} onClose={() => setMoving(null)}>
        <MovementForm onSubmit={movement} />
      </Modal>
      <Modal open={Boolean(viewing)} title="Detalle de suministro" onClose={() => setViewing(null)}>
        {viewing && <SupplyDetails supply={viewing} />}
      </Modal>
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Eliminar suministro"
        message={`Se eliminará ${deleting?.nombre || 'el suministro seleccionado'}.`}
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
};

export default SuppliesPage;
