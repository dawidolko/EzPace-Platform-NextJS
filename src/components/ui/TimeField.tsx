/*
 * A time such as 49:30 or 1:52:07. What is typed is read when the field is left or Enter is
 * pressed, so half a time never recalculates the page. Arrow keys change it by ten seconds.
 */
'use client';

import { useId, useState } from 'react';
import { formatTime, parseTime } from '@/lib/race';

export function TimeField({
  label,
  hint,
  error,
  seconds,
  accepts,
  refused,
  onChange,
}: {
  label: string;
  hint: string;
  error: string;
  seconds: number;
  /** Whether the time makes sense here. */
  accepts: (seconds: number) => boolean;
  refused: string;
  onChange: (seconds: number) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const [fault, setFault] = useState('');

  function commit(text: string) {
    const value = parseTime(text);
    if (value === null) return setFault(error);
    if (!accepts(value)) return setFault(refused);
    setFault('');
    setDraft(null);
    if (value !== seconds) onChange(value);
  }

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <input
        id={id}
        className="control"
        type="text"
        inputMode="text"
        autoComplete="off"
        spellCheck={false}
        value={draft ?? formatTime(seconds)}
        aria-invalid={fault ? true : undefined}
        aria-describedby={`${id}-hint${fault ? ` ${id}-fault` : ''}`}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={(event) => event.target.select()}
        onBlur={(event) => commit(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') commit(event.currentTarget.value);
          if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
          event.preventDefault();
          const next = seconds + (event.key === 'ArrowUp' ? 10 : -10);
          if (!accepts(next)) return;
          setDraft(null);
          setFault('');
          onChange(next);
        }}
      />
      <span id={`${id}-hint`} className="sr">
        {hint}
      </span>
      {fault && (
        <p id={`${id}-fault`} className="field__fault" role="alert">
          {fault}
        </p>
      )}
    </div>
  );
}
