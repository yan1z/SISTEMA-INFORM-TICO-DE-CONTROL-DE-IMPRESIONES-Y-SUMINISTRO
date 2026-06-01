import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { CounterForm } from './CounterForm';
import { PaperRechargeForm } from './PaperRechargeForm';
import { TonerForm } from './TonerForm';

const schema = yup.object({
  impresora_id: yup.number().typeError('Seleccione una impresora.').required(),
  contador: yup.number().typeError('Ingrese un número válido.').min(0).required(),
  cantidad_papel: yup.number().typeError('Ingrese un número válido.').min(0).required(),
  fecha: yup.string().required('La fecha es obligatoria.'),
  cambio_toner: yup.boolean().default(false)
});

export const DailyRecordForm = ({ printers, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      impresora_id: '',
      contador: 0,
      cantidad_papel: 0,
      fecha: new Date().toISOString().slice(0, 10),
      cambio_toner: false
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
      <Input label="Fecha" type="date" error={errors.fecha?.message} {...register('fecha')} />
      <CounterForm register={register} error={errors.contador?.message} />
      <PaperRechargeForm register={register} error={errors.cantidad_papel?.message} />
      <TonerForm register={register} />
      <div className="md:col-span-2 flex justify-end">
        <Button>Registrar</Button>
      </div>
    </form>
  );
};
