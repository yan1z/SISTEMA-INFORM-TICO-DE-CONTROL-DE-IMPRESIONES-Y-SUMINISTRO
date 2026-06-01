import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { LogIn } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = yup.object({
  usuario: yup.string().required('Ingrese su usuario.'),
  password: yup.string().required('Ingrese su contraseña.')
});

export const LoginForm = ({ onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  });

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Usuario" placeholder="admin" error={errors.usuario?.message} {...register('usuario')} />
      <Input
        label="Contraseña"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password')}
      />
      <Button disabled={loading} className="w-full">
        <LogIn size={18} />
        {loading ? 'Ingresando...' : 'Ingresar'}
      </Button>
    </form>
  );
};
