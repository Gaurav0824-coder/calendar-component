// src/components/Calendar/EventModal.tsx
import React, { useEffect, useState } from "react";
import type { CalendarEvent } from "../../types/calendar.types";
import { Modal } from "../primitives/Modal";
import { Button } from "../primitives/Button";
import { format } from "../../utils/date.utils";

interface EventModalProps {
  open: boolean;
  initialDate: Date | null;
  event: CalendarEvent | null;
  onClose: () => void;
  onCreate: (event: Omit<CalendarEvent, "id">) => void;
  onUpdate: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
}

const COLORS = [
  "#3b82f6",
  "#ec4899",
  "#22c55e",
  "#f97316",
  "#a855f7",
  "#64748b",
];

export const EventModal: React.FC<EventModalProps> = ({
  open,
  initialDate,
  event,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  // isEdit is true when we actually have an event object
  const isEdit = event !== null;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDateTime, setStartDateTime] = useState("");
  const [endDateTime, setEndDateTime] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    if (event != null) {
      // 👇 explicitly treat `event` as a CalendarEvent here
      const e = event as CalendarEvent;

      setTitle(e.title);
      setDescription(e.description ?? "");
      setColor(e.color ?? COLORS[0]);
      setStartDateTime(format(e.start, "yyyy-MM-dd'T'HH:mm"));
      setEndDateTime(format(e.end, "yyyy-MM-dd'T'HH:mm"));
    } else if (initialDate) {
      const start = new Date(initialDate);
      start.setHours(9, 0, 0, 0);
      const end = new Date(start);
      end.setHours(10);

      setTitle("");
      setDescription("");
      setColor(COLORS[0]);
      setStartDateTime(format(start, "yyyy-MM-dd'T'HH:mm"));
      setEndDateTime(format(end, "yyyy-MM-dd'T'HH:mm"));
    }

    setError(null);
  }, [open, event, initialDate]);

  const handleSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    if (!startDateTime || !endDateTime || !title.trim()) {
      setError("Title, start and end time are required.");
      return;
    }

    const start = new Date(startDateTime);
    const end = new Date(endDateTime);

    if (end <= start) {
      setError("End time must be after start time.");
      return;
    }

    const base = {
      title: title.trim(),
      description: description.trim() || undefined,
      start,
      end,
      color,
      category: event?.category ?? "General",
    };

    if (isEdit && event) {
      // here TS is happy because we also check `event`
      onUpdate({ ...event, ...base });
    } else {
      onCreate(base);
    }

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} titleId="event-modal-title">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="event-modal-title"
              className="text-lg font-semibold text-muted-900"
            >
              {isEdit ? "Edit Event" : "Create Event"}
            </h2>
            <p className="text-xs text-muted-500 mt-1">
              Add details for your calendar event.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-muted-700">
              Title
            </label>
            <input
              type="text"
              className="w-full rounded-xl border border-muted-200 px-3 py-1.5 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-muted-700">
              Description
            </label>
            <textarea
              className="w-full rounded-xl border border-muted-200 px-3 py-1.5 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-muted-700">
                Start
              </label>
              <input
                type="datetime-local"
                className="w-full rounded-xl border border-muted-200 px-3 py-1.5 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                value={startDateTime}
                onChange={(e) => setStartDateTime(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-muted-700">
                End
              </label>
              <input
                type="datetime-local"
                className="w-full rounded-xl border border-muted-200 px-3 py-1.5 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                value={endDateTime}
                onChange={(e) => setEndDateTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-muted-700">
              Color
            </label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="h-6 w-6 rounded-full border-2 border-transparent"
                  style={{
                    backgroundColor: c,
                    boxShadow:
                      color === c
                        ? "0 0 0 2px rgba(37, 99, 235, 0.8)"
                        : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}

        <div className="flex items-center justify-between pt-2">
          {isEdit && event && (
            <Button
              type="button"
              variant="danger"
              onClick={() => {
                onDelete(event.id);
                onClose();
              }}
            >
              Delete
            </Button>
          )}

          <div className="ml-auto flex gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{isEdit ? "Save" : "Create"}</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
