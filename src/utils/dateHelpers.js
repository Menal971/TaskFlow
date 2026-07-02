import {
  format,
  isToday,
  isTomorrow,
  isPast,
  isValid,
  parseISO,
  differenceInCalendarDays,
  startOfDay,
} from 'date-fns';

export function toDate(dateValue) {
  if (!dateValue) return null;

  if (dateValue instanceof Date) {
    return isValid(dateValue) ? dateValue : null;
  }

  const parsed = parseISO(dateValue);
  return isValid(parsed) ? parsed : null;
}

export function formatTaskDate(dateValue) {
  const date = toDate(dateValue);
  if (!date) return 'No due date';

  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';

  return format(date, 'MMM d, yyyy');
}

export function formatTaskDateDetailed(dateValue) {
  const date = toDate(dateValue);
  if (!date) return 'No due date';
  return format(date, 'EEE, MMM d, yyyy');
}

export function isTaskOverdue(task) {
  if (!task?.dueDate || task?.completed) return false;
  const dueDate = toDate(task.dueDate);
  if (!dueDate) return false;

  return isPast(startOfDay(dueDate)) && !isToday(dueDate);
}

export function isTaskDueToday(task) {
  if (!task?.dueDate) return false;
  const dueDate = toDate(task.dueDate);
  return dueDate ? isToday(dueDate) : false;
}

export function isTaskUpcoming(task) {
  if (!task?.dueDate || task?.completed) return false;
  const dueDate = toDate(task.dueDate);
  if (!dueDate) return false;

  const daysDiff = differenceInCalendarDays(startOfDay(dueDate), startOfDay(new Date()));
  return daysDiff > 0;
}

export function getRelativeDueLabel(task) {
  if (!task?.dueDate) return 'No due date';

  if (isTaskOverdue(task)) return 'Overdue';
  if (isTaskDueToday(task)) return 'Due today';

  const dueDate = toDate(task.dueDate);
  if (!dueDate) return 'No due date';

  const daysDiff = differenceInCalendarDays(startOfDay(dueDate), startOfDay(new Date()));

  if (daysDiff === 1) return 'Due tomorrow';
  if (daysDiff > 1) return `Due in ${daysDiff} days`;

  return formatTaskDate(task.dueDate);
}