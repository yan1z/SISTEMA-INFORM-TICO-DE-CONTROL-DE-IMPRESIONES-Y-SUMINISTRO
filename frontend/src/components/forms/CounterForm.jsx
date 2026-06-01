import { Input } from '../ui/Input';

export const CounterForm = ({ register, error }) => (
  <Input label="Contador diario" type="number" error={error} {...register('contador')} />
);
