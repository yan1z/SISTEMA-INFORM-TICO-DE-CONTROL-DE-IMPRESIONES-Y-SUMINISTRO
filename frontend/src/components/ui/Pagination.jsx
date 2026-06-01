import { Button } from './Button';

export const Pagination = ({ page, totalPages, onChange }) => (
  <div className="flex items-center justify-end gap-3 text-sm text-slate-400">
    <span>
      Página {page} de {totalPages}
    </span>
    <Button variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
      Anterior
    </Button>
    <Button variant="secondary" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
      Siguiente
    </Button>
  </div>
);
