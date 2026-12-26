import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = 'max-w-lg',
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B3A]/45 p-4 backdrop-blur-[1px]">
      <div
        className={`w-full ${maxWidth} rounded-xl border border-[#E3E8ED] bg-white shadow-xl`}
      >
        <div className="flex items-start justify-between border-b border-[#E3E8ED] px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-[#17212B]">{title}</h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#667085]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[#667085] hover:bg-[#F6F8FA] hover:text-[#17212B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2.5 border-t border-[#E3E8ED] bg-[#F6F8FA]/60 px-5 py-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#172B3A]/40">
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#E3E8ED] bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#E3E8ED] px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-[#17212B]">{title}</h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#667085]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[#667085] hover:bg-[#F6F8FA] hover:text-[#17212B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
};

interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  tone?: 'danger' | 'primary';
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  tone = 'primary',
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      maxWidth="max-w-md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#E3E8ED] bg-white px-3.5 py-1.5 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold text-white ${
              tone === 'danger'
                ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                : 'bg-[#167C80] hover:bg-[#12666A]'
            }`}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="text-sm text-[#667085]">{message}</p>
    </Modal>
  );
};
