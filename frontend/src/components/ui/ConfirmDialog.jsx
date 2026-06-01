import { Button } from './Button';
import { Modal } from './Modal';

export const ConfirmDialog = ({ open, title, message, onCancel, onConfirm }) => (
  <Modal open={open} title={title} onClose={onCancel}>
    <div className="grid gap-5">
      <p className="text-slate-300">{message}</p>
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Confirmar
        </Button>
      </div>
    </div>
  </Modal>
);
