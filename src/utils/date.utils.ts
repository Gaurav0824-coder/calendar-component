import {
  addMonths,
  addWeeks,
  differenceInMinutes,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format as dfFormat,
  isSameDay as dfIsSameDay,
  isSameMonth as dfIsSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
  subWeeks,
} from "date-fns";

export const format = dfFormat;
export const isSameDay = dfIsSameDay;
export const isSameMonth = dfIsSameMonth;

export const getMonthGrid = (
  currentDate: Date,
  weekStartsOn: 0 | 1 = 0
): Date[] => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const gridStart = startOfWeek(monthStart, { weekStartsOn });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn });

  return eachDayOfInterval({ start: gridStart, end: gridEnd });
};

export const getWeekRange = (
  currentDate: Date,
  weekStartsOn: 0 | 1 = 0
): { start: Date; end: Date; days: Date[] } => {
  const start = startOfWeek(currentDate, { weekStartsOn });
  const end = endOfWeek(currentDate, { weekStartsOn });
  const days = eachDayOfInterval({ start, end });
  return { start, end, days };
};

export const isToday = (date: Date): boolean => {
  const now = new Date();
  return dfIsSameDay(date, now);
};

export const getTimeLabel = (hour: number): string =>
  `${hour.toString().padStart(2, "0")}:00`;

export const minutesFromDayStart = (date: Date): number =>
  date.getHours() * 60 + date.getMinutes();

export { addMonths, addWeeks, subMonths, subWeeks, differenceInMinutes };
