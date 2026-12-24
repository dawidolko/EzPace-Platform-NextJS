/* A short message at the bottom edge, read aloud, with one optional action. */
'use client';

import { useEffect } from 'react';

export type Message = { text: string; action?: { label: string; run: () => void } } | null;

export function Toast({ message, clear }: { message: Message; clear: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(clear, message.action ? 8000 : 4000);
    return () => clearTimeout(timer);
  }, [message, clear]);

  return (
    <div
      className="toast"
      role="status"
      aria-live="polite"
      data-open={Boolean(message) || undefined}
    >
      {message && (
        <>
          <span>{message.text}</span>
          {message.action && (
            <button
              type="button"
              onClick={() => {
                message.action?.run();
                clear();
              }}
            >
              {message.action.label}
            </button>
          )}
        </>
      )}
    </div>
  );
}
