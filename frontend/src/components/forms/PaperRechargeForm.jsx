import { Input } from '../ui/Input';

export const PaperRechargeForm = ({ register, error }) => (
  <Input label="Recarga de papel" type="number" error={error} {...register('cantidad_papel')} />
);
