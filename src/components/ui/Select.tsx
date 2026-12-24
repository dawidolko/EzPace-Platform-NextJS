/*
 * A select with its own list, built on the combobox pattern: arrows, Home, End, letters,
 * Enter and Escape work, and the list closes when the focus leaves it.
 */
'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './Icon';

type Option<T extends string> = { value: T; label: string };

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  hideLabel = false,
}: {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  hideLabel?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const chosen = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(chosen);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: 'nearest' });
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, active, id]);

  const show = () => {
    setActive(chosen);
    setOpen(true);
  };
  const pick = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
    button.current?.focus();
  };

  function search(letter: string) {
    const now = Date.now();
    const text = (now - typed.current.at > 700 ? '' : typed.current.text) + letter.toLowerCase();
    typed.current = { text, at: now };
    const found = options.findIndex((option) => option.label.toLowerCase().startsWith(text));
    if (found >= 0) {
      setActive(found);
      if (!open) onChange(options[found].value);
    }
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const last = options.length - 1;
    const steps: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
    };
    if (event.key in steps) {
      event.preventDefault();
      if (open) setActive(steps[event.key]);
      else show();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) pick(active);
      else show();
    } else if (event.key === 'Escape' && open) {
      event.stopPropagation();
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Tab') setOpen(false);
    else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) search(event.key);
  }

  return (
    <div className="field select" ref={root}>
      <span id={`${id}-label`} className={hideLabel ? 'sr' : 'field__label'}>
        {label}
      </span>
      <button
        ref={button}
        type="button"
        role="combobox"
        className="control select__button"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={(event) => {
          if (!root.current?.contains(event.relatedTarget as Node)) setOpen(false);
        }}
      >
        <span id={`${id}-value`}>{options[chosen].label}</span>
        <Icon name="chevron" size={18} />
      </button>
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        className="popup select__list"
        hidden={!open}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === chosen}
            data-active={index === active || undefined}
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={() => setActive(index)}
            onClick={() => pick(index)}
          >
            <span>{option.label}</span>
            {index === chosen && <Icon name="check" size={18} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
