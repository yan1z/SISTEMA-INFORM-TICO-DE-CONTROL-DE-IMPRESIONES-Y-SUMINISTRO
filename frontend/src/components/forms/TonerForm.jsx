export const TonerForm = ({ register }) => (
  <label className="flex items-center gap-3 text-sm text-slate-300">
    <input type="checkbox" className="h-4 w-4 accent-cyan-300" {...register('cambio_toner')} />
    Cambio de tóner realizado
  </label>
);
