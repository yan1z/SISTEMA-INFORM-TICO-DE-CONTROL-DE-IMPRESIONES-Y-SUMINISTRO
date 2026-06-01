import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

const schema = yup.object({
  impresora_id: yup.number().typeError('Seleccione una impresora.').required(),
  descripcion: yup.string().required('La descripción es obligatoria.'),
  tecnico_asignado: yup.string().required('El técnico es obligatorio.'),
  estado: yup.string().oneOf(['pendiente', 'en_proceso', 'finalizado']).required(),
  fecha: yup.string().required('La fecha es obligatoria.'),
  solucion: yup.string().default('')
});

export const MaintenanceForm = ({ printers, initialValues, onSubmit, submitLabel = 'Guardar' }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialValues || {
      impresora_id: '',
      descripcion: '',
      tecnico_asignado: '',
      estado: 'pendiente',
      fecha: new Date().toISOString().slice(0, 10),
      solucion: ''
    }
  });

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <Select label="Impresora" error={errors.impresora_id?.message} {...register('impresora_id')}>
        <option value="">Seleccione</option>
        {printers.map((printer) => (
          <option key={printer.id} value={printer.id}>
            {printer.nombre}
          </option>
        ))}
      </Select>
      <Input label="Técnico asignado" error={errors.tecnico_asignado?.message} {...register('tecnico_asignado')} />
      <Input label="Fecha" type="date" error={errors.fecha?.message} {...register('fecha')} />
      <Select label="Estado" error={errors.estado?.message} {...register('estado')}>
        <option value="pendiente">Pendiente</option>
        <option value="en_proceso">En proceso</option>
        <option value="finalizado">Finalizado</option>
      </Select>
      <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
        <span>Descripción</span>
        <textarea className="min-h-24 rounded-md border border-slate-700 bg-slate-900 p-3 outline-none focus:border-cyan-400" {...register('descripcion')} />
        {errors.descripcion && <span className="text-xs text-rose-300">{errors.descripcion.message}</span>}
      </label>
      <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
        <span>Solución</span>
        <textarea className="min-h-24 rounded-md border border-slate-700 bg-slate-900 p-3 outline-none focus:border-cyan-400" {...register('solucion')} />
      </label>
      <div className="md:col-span-2 flex justify-end">
        <Button>{submitLabel}</Button>
      </div>
    </form>
  );
};
