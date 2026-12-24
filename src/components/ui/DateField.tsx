/*
 * A date chosen from a month. The grid follows the pattern for date pickers: arrows move by
 * a day or a week, Page Up and Page Down by a month, Home and End to the ends of the week.
 */
'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { addDays, monthGrid, monthOf, shiftMonth, weekday, type Day } from '@/lib/dates';
import { SHORT_DAYS, WEEKDAYS, fullDate, monthName, shortDate, type Locale } from '@/lib/i18n';
import { Icon } from './Icon';

export function DateField({
  label,
  value,
  min,
  max,
  locale,
  texts,
  note,
  onChange,
}: {
  label: string;
  value: Day;
  min: Day;
  max: Day;
  locale: Locale;
  texts: { pickDate: string; previousMonth: string; nextMonth: string };
  note?: string;
  onChange: (day: Day) => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(value);
  const moved = useRef(false);
  const month = monthOf(focus);
  const inside = (day: Day) => (day < min ? min : day > max ? max : day);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  useEffect(() => {
    if (!open || !moved.current) return;
    moved.current = false;
    grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [open, focus]);

  const go = (day: Day) => {
    moved.current = true;
    setFocus(inside(day));
  };
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const jump = (by: number) => {
    const next = `${shiftMonth(month, by)}${focus.slice(7)}`;
    const valid = monthGrid(shiftMonth(month, by)).includes(next) && next.slice(8) <= '28';
    return inside(valid ? next : `${shiftMonth(month, by)}-28`);
  };

  function onKeyDown(event: React.KeyboardEvent) {
    const steps: Record<string, () => Day> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, 1 - weekday(focus)),
      End: () => addDays(focus, 7 - weekday(focus)),
      PageUp: () => jump(-1),
      PageDown: () => jump(1),
    };
    if (!steps[event.key]) return;
    event.preventDefault();
    go(steps[event.key]());
  }

  return (
    <div
      className="field date"
      ref={root}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        event.stopPropagation();
        event.preventDefault();
        close();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget as Node))
          setOpen(false);
      }}
    >
      <span id={`${id}-label`} className="field__label">
        {label}
      </span>
      <button
        ref={button}
        type="button"
        className="control select__button"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          moved.current = !open;
          setFocus(inside(value));
          setOpen(!open);
        }}
      >
        <span id={`${id}-value`}>
          {shortDate(value, locale)} {value.slice(0, 4)}
        </span>
        <Icon name="calendar" size={18} />
      </button>
      {open && (
        <div className="popup date__popup" role="dialog" aria-label={texts.pickDate}>
          <div className="date__head">
            <button
              type="button"
              className="icon-button"
              aria-label={texts.previousMonth}
              disabled={month <= monthOf(min)}
              onClick={() => setFocus(jump(-1))}
            >
              <Icon name="left" />
            </button>
            <strong aria-live="polite">{monthName(month, locale)}</strong>
            <button
              type="button"
              className="icon-button"
              aria-label={texts.nextMonth}
              disabled={month >= monthOf(max)}
              onClick={() => setFocus(jump(1))}
            >
              <Icon name="right" />
            </button>
          </div>
          <div
            ref={grid}
            role="grid"
            aria-label={monthName(month, locale)}
            className="date__grid"
            onKeyDown={onKeyDown}
          >
            <div role="row">
              {SHORT_DAYS[locale].map((name, index) => (
                <span role="columnheader" key={name} aria-label={WEEKDAYS[locale][index]}>
                  {name.replace('.', '').slice(0, 2)}
                </span>
              ))}
            </div>
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <div role="row" key={row}>
                {monthGrid(month)
                  .slice(row * 7, row * 7 + 7)
                  .map((day) => (
                    <button
                      key={day}
                      type="button"
                      role="gridcell"
                      tabIndex={day === focus ? 0 : -1}
                      aria-selected={day === value}
                      aria-label={fullDate(day, locale)}
                      disabled={day < min || day > max}
                      data-other={monthOf(day) !== month || undefined}
                      onClick={() => {
                        onChange(day);
                        close();
                      }}
                    >
                      {Number(day.slice(8))}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </div>
      )}
      {note && <p className="field__note">{note}</p>}
    </div>
  );
}
