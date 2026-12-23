import { useLayoutEffect, useRef, type ReactNode } from 'react';

type PanelProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function Panel({ title, onClose, children }: PanelProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="panel">
        <div className="panel-bar">
          <span>{title}</span>
          <button onClick={onClose}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
