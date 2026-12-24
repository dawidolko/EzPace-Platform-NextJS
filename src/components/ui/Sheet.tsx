/*
 * A dialog on top of the native element, so focus, Escape and the page behind it are handled
 * by the browser. On a phone it slides up from the bottom edge.
 */
'use client';

import { useEffect, useId, useRef } from 'react';
import { Icon } from './Icon';

export function Sheet({
  open,
  title,
  close,
  full = false,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  close: string;
  /** Covers the whole window on a phone, as the menu does. */
  full?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`sheet${full ? ' sheet--full' : ''}`}
      aria-labelledby={id}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      <div className="sheet__inner">
        <div className="sheet__head">
          <h2 id={id}>{title}</h2>
          <button
            type="button"
            className="icon-button"
            aria-label={close}
            onClick={() => ref.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="sheet__body">{open && children}</div>
      </div>
    </dialog>
  );
}
