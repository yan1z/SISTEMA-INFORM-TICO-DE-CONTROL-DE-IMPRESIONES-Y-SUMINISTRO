import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

const schema = yup.object({
  nombre: yup.string().required('El nombre es obligatorio.'),
  modelo: yup.string().default(''),
  ubicacion: yup.string().required('La ubicación es obligatoria.'),
  estado: yup.string().oneOf(['activa', 'inactiva', 'mantenimiento']).required(),
  contador_actual: yup.number().typeError('Ingrese un número válido.').min(0).required()
});

export const PrinterForm = ({ initialValues, onSubmit, submitLabel = 'Guardar' }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialValues || {
      nombre: '',
      modelo: '',
      ubicacion: '',
      estado: 'activa',
      contador_actual: 0
    }
  });

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Nombre" error={errors.nombre?.message} {...register('nombre')} />
      <Input label="Modelo" error={errors.modelo?.message} {...register('modelo')} />
      <Input label="Ubicación" error={errors.ubicacion?.message} {...register('ubicacion')} />
      <Input label="Contador actual" type="number" error={errors.contador_actual?.message} {...register('contador_actual')} />
      <Select label="Estado" error={errors.estado?.message} {...register('estado')}>
        <option value="activa">Activa</option>
        <option value="inactiva">Inactiva</option>
        <option value="mantenimiento">Mantenimiento</option>
      </Select>
      <div className="md:col-span-2 flex justify-end">
        <Button>{submitLabel}</Button>
      </div>
    </form>
  );
};
