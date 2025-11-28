import React, { useMemo, useState } from "react";
import { clsx } from "clsx";
import type {
  CalendarEvent,
  CalendarViewMode,
  CalendarViewProps,
} from "../../types/calendar.types";
import { useCalendar } from "../../hooks/useCalendar";
import { useEventManager } from "../../hooks/useEventManager";
import { MonthView } from "./MonthView";
import { WeekView } from "./WeekView";
import { EventModal } from "./EventModal";
import { Button } from "../primitives/Button";
import { Select } from "../primitives/Select";
import { format } from "../../utils/date.utils";

export const CalendarView: React.FC<CalendarViewProps> = ({
  events = [],
  initialDate,
  initialView = "month",
  onEventAdd,
  onEventUpdate,
  onEventDelete,
}) => {
  const {
    state: { currentDate, view, selectedDate },
    setView,
    setSelectedDate,
    goToToday,
    goToNext,
    goToPrevious,
  } = useCalendar(initialDate ?? new Date(), initialView);

  const {
    events: managedEvents,
    addEvent,
    updateEvent,
    deleteEvent,
  } = useEventManager({
    initialEvents: events,
    onEventAdd,
    onEventUpdate,
    onEventDelete,
  });

  const [activeEvent, setActiveEvent] = useState<CalendarEvent | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setActiveEvent(null);
    setModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent) => {
    setActiveEvent(event);
    setSelectedDate(event.start);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setActiveEvent(null);
  };

  const title = useMemo(
    () =>
      view === "month"
        ? format(currentDate, "MMMM yyyy")
        : format(currentDate, "MMMM d, yyyy"),
    [currentDate, view]
  );

  const viewOptions: { label: string; value: CalendarViewMode }[] = [
    { label: "Month", value: "month" },
    { label: "Week", value: "week" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-muted-100 p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-lg sm:text-xl font-semibold text-muted-900">
            Calendar
          </h1>
          <p className="text-xs text-muted-500">{title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              onClick={goToPrevious}
              aria-label="Previous"
            >
              ‹
            </Button>
            <Button variant="ghost" onClick={goToToday}>
              Today
            </Button>
            <Button variant="ghost" onClick={goToNext} aria-label="Next">
              ›
            </Button>
          </div>

          <Select
            aria-label="View"
            value={view}
            onChange={(value) => setView(value as CalendarViewMode)}
            options={viewOptions}
          />
        </div>
      </div>

      {/* Body */}
      <div className={clsx("space-y-4", view === "week" && "-mx-4 sm:mx-0")}>
        {view === "month" ? (
          <MonthView
            currentDate={currentDate}
            events={managedEvents}
            selectedDate={selectedDate}
            onDayClick={handleDayClick}
            onEventClick={handleEventClick}
          />
        ) : (
          <WeekView
            currentDate={currentDate}
            events={managedEvents}
            onEventClick={handleEventClick}
          />
        )}
      </div>

      {/* Event modal */}
      <EventModal
        open={modalOpen}
        initialDate={selectedDate}
        event={activeEvent}
        onClose={handleCloseModal}
        onCreate={addEvent}
        onUpdate={updateEvent}
        onDelete={deleteEvent}
      />
    </div>
  );
};
