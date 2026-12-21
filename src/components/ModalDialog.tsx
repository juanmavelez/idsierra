import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  closeLabel: string;
  headerMeta?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Shared accessible native `<dialog>` shell using `showModal()`, `closedby="any"`
 * with Safari light-dismiss fallback, and top-layer focus/scroll handling.
 */
export function ModalDialog({
  open,
  onClose,
  labelledBy,
  closeLabel,
  headerMeta,
  footer,
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without native `closedby="any"` (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90vh] p-0 bg-white border border-[#DDE5F4] rounded-xl shadow-xl text-slate-900 overflow-hidden"
    >
      <div className="max-h-[90vh] flex flex-col">
        <div className="bg-white/95 backdrop-blur-sm border-b border-[#DDE5F4] px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">{headerMeta}</div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={closeLabel}
            className="p-1.5 text-slate-500 hover:text-[#4338CA] hover:bg-[#EEF2FF] rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto flex-1">{children}</div>

        {footer && (
          <div className="bg-[#F4F7FC] border-t border-[#DDE5F4] px-6 py-4 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </dialog>
  );
}
