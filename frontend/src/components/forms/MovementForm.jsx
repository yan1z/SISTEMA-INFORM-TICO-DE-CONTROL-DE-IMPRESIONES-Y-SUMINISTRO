import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

const schema = yup.object({
  tipo: yup.string().oneOf(['entrada', 'salida']).required(),
  cantidad: yup.number().typeError('Ingrese un número válido.').min(1).required(),
  observacion: yup.string().default('')
});

export const MovementForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { tipo: 'entrada', cantidad: 1, observacion: '' }
  });

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <Select label="Tipo" error={errors.tipo?.message} {...register('tipo')}>
        <option value="entrada">Entrada</option>
        <option value="salida">Salida</option>
      </Select>
      <Input label="Cantidad" type="number" error={errors.cantidad?.message} {...register('cantidad')} />
      <Input label="Observación" error={errors.observacion?.message} {...register('observacion')} />
      <div className="flex justify-end">
        <Button>Registrar</Button>
      </div>
    </form>
  );
};
