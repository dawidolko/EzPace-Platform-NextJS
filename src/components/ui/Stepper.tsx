/* A number between two buttons. Arrow keys work on the number itself (spinbutton). */
'use client';

import { useId } from 'react';
import { Icon } from './Icon';

export function Stepper({
  label,
  hint,
  value,
  text,
  min,
  max,
  less,
  more,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  /** The value with its unit. */
  text: string;
  min: number;
  max: number;
  less: string;
  more: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const set = (next: number) => onChange(Math.min(max, Math.max(min, next)));
  const keys: Record<string, number> = {
    ArrowUp: value + 1,
    ArrowRight: value + 1,
    ArrowDown: value - 1,
    ArrowLeft: value - 1,
    PageUp: value + 5,
    PageDown: value - 5,
    Home: min,
    End: max,
  };
  return (
    <div className="field">
      <span id={id} className="field__label">
        {label}
      </span>
      <div className="control stepper">
        <button
          type="button"
          aria-label={`${less}: ${label}`}
          disabled={value <= min}
          onClick={() => set(value - 1)}
        >
          <Icon name="minus" size={18} />
        </button>
        <span
          role="spinbutton"
          tabIndex={0}
          aria-labelledby={id}
          aria-describedby={hint ? `${id}-hint` : undefined}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={text}
          onKeyDown={(event) => {
            if (!(event.key in keys)) return;
            event.preventDefault();
            set(keys[event.key]);
          }}
        >
          {text}
        </span>
        <button
          type="button"
          aria-label={`${more}: ${label}`}
          disabled={value >= max}
          onClick={() => set(value + 1)}
        >
          <Icon name="plus" size={18} />
        </button>
      </div>
      {hint && (
        <span id={`${id}-hint`} className="sr">
          {hint}
        </span>
      )}
    </div>
  );
}
