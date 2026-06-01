import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = yup.object({
  nombre: yup.string().required('El nombre es obligatorio.'),
  tipo: yup.string().required('El tipo es obligatorio.'),
  cantidad: yup.number().typeError('Ingrese un número válido.').min(0).required(),
  stock_minimo: yup.number().typeError('Ingrese un número válido.').min(0).required(),
  stock_maximo: yup.number().typeError('Ingrese un número válido.').min(yup.ref('stock_minimo'), 'Debe ser mayor o igual al mínimo.').required(),
  codigo_unico: yup.string().required('El código es obligatorio.'),
  fecha_ingreso: yup.string().required('La fecha es obligatoria.')
});

export const SupplyForm = ({ initialValues, onSubmit, submitLabel = 'Guardar' }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialValues || {
      nombre: '',
      tipo: '',
      cantidad: 0,
      stock_minimo: 0,
      stock_maximo: 0,
      codigo_unico: '',
      fecha_ingreso: new Date().toISOString().slice(0, 10)
    }
  });

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Nombre" error={errors.nombre?.message} {...register('nombre')} />
      <Input label="Tipo" error={errors.tipo?.message} {...register('tipo')} />
      <Input label="Cantidad" type="number" error={errors.cantidad?.message} {...register('cantidad')} />
      <Input label="Stock mínimo" type="number" error={errors.stock_minimo?.message} {...register('stock_minimo')} />
      <Input label="Stock máximo" type="number" error={errors.stock_maximo?.message} {...register('stock_maximo')} />
      <Input label="Código único" error={errors.codigo_unico?.message} {...register('codigo_unico')} />
      <Input label="Fecha de ingreso" type="date" error={errors.fecha_ingreso?.message} {...register('fecha_ingreso')} />
      <div className="md:col-span-2 flex justify-end">
        <Button>{submitLabel}</Button>
      </div>
    </form>
  );
};
