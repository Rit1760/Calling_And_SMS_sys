'use client';

import { useMemo, useState } from 'react';
import Icon from '@/components/ui/Icon/Icon';
import Card from '@/components/ui/Card/Card';
import './MiniCalendar.css';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const EVENT_DAYS = [3, 8, 14, 19, 24, 27];

export default function MiniCalendar() {
  const [cursor, setCursor] = useState(() => new Date());

  const { weeks, monthLabel, today } = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < startOffset; i += 1) cells.push(null);
    for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);

    const weeksArr = [];
    for (let i = 0; i < cells.length; i += 7) weeksArr.push(cells.slice(i, i + 7));

    const now = new Date();
    const isCurrentMonth = now.getFullYear() === year && now.getMonth() === month;

    return {
      weeks: weeksArr,
      monthLabel: first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      today: isCurrentMonth ? now.getDate() : null,
    };
  }, [cursor]);

  const shiftMonth = (delta) => {
    setCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  return (
    <Card className="mini-calendar" padded>
      <div className="mini-calendar__header">
        <h3 className="mini-calendar__title">{monthLabel}</h3>
        <div className="mini-calendar__nav">
          <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month">
            <Icon name="chevronLeft" size={14} />
          </button>
          <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month">
            <Icon name="chevronRight" size={14} />
          </button>
        </div>
      </div>
      <div className="mini-calendar__grid mini-calendar__grid--head">
        {WEEKDAYS.map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>
      {weeks.map((week, wi) => (
        <div className="mini-calendar__grid" key={wi}>
          {week.map((day, di) => (
            <span
              key={di}
              className={`mini-calendar__cell ${day === today ? 'mini-calendar__cell--today' : ''} ${
                day && EVENT_DAYS.includes(day) ? 'mini-calendar__cell--event' : ''
              }`}
            >
              {day || ''}
            </span>
          ))}
        </div>
      ))}
    </Card>
  );
}
