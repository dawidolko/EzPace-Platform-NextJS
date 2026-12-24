/* One choice out of a few, shown side by side. Real radio buttons underneath. */
'use client';

import { useId } from 'react';

export function Segments<T extends string | number>({
  label,
  value,
  options,
  onChange,
  hideLabel = false,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; long?: string }[];
  onChange: (value: T) => void;
  hideLabel?: boolean;
}) {
  const name = useId();
  return (
    <fieldset className="field segments">
      <legend className={hideLabel ? 'sr' : 'field__label'}>{label}</legend>
      <div className="segments__row">
        {options.map((option) => (
          <label key={option.value} className="segments__item">
            <input
              type="radio"
              name={name}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              aria-label={option.long}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
