import React, { useMemo } from "react";
import type { CalendarEvent } from "../../types/calendar.types";
import { computeWeekLayout, getEventsForWeek } from "../../utils/event.utils";
import { getTimeLabel, getWeekRange } from "../../utils/date.utils";

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

export const WeekView: React.FC<WeekViewProps> = ({
  currentDate,
  events,
  onEventClick,
}) => {
  const { days } = useMemo(() => getWeekRange(currentDate), [currentDate]);
  const weekEvents = useMemo(
    () => getEventsForWeek(events, days),
    [events, days]
  );
  const positioned = useMemo(() => computeWeekLayout(weekEvents), [weekEvents]);

  return (
    <div className="flex border border-muted-100 rounded-2xl overflow-hidden bg-white">
      {/* Time column */}
      <div className="w-12 flex flex-col border-r border-muted-100 bg-muted-50">
        {HOURS.map((h) => (
          <div
            key={h}
            className="relative h-12 text-[10px] text-muted-400 text-right pr-1 pt-1"
          >
            {getTimeLabel(h)}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="flex-1 grid grid-cols-7 relative">
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className="border-r last:border-r-0 border-muted-100"
          >
            {HOURS.map((h) => (
              <div key={h} className="h-12 border-b border-muted-50" />
            ))}
          </div>
        ))}

        {/* Events layer */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-7">
          {days.map((day) => {
            const dayEvents = positioned.filter(
              (ev) => ev.start.toDateString() === day.toDateString()
            );
            return (
              <div key={day.toISOString()} className="relative">
                {dayEvents.map((ev) => {
                  const topPercent = (ev.top / (24 * 60)) * 100;
                  const heightPercent = (ev.height / (24 * 60)) * 100;
                  const widthPercent = 100 / ev.columnCount;
                  const leftPercent = ev.column * widthPercent;

                  return (
                    <button
                      key={ev.id}
                      type="button"
                      className="absolute pointer-events-auto rounded-xl px-1.5 py-0.5 text-[11px] text-left overflow-hidden shadow-soft"
                      style={{
                        top: `${topPercent}%`,
                        height: `${heightPercent}%`,
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                        backgroundColor: `${ev.color ?? "#3b82f6"}33`,
                        borderLeft: `3px solid ${ev.color ?? "#3b82f6"}`,
                      }}
                      onClick={() => onEventClick(ev)}
                    >
                      <div className="font-semibold truncate">{ev.title}</div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
