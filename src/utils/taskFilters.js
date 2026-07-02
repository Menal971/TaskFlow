import { isTaskDueToday, isTaskUpcoming } from './dateHelpers';

const priorityRank = {
  high: 3,
  medium: 2,
  low: 1,
};

export function matchesSearch(task, query) {
  if (!query?.trim()) return true;

  const normalized = query.toLowerCase().trim();
  const haystack = [
    task.title,
    task.description,
    task.category,
    ...(task.tags || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalized);
}

export function matchesStatus(task, status) {
  if (!status || status === 'all') return true;
  return task.status === status;
}

export function matchesPriority(task, priority) {
  if (!priority || priority === 'all') return true;
  return task.priority === priority;
}

export function filterTasksByView(tasks, view) {
  switch (view) {
    case 'today':
      return tasks.filter((task) => isTaskDueToday(task) && !task.completed);

    case 'upcoming':
      return tasks.filter((task) => isTaskUpcoming(task));

    case 'high-priority':
      return tasks.filter((task) => task.priority === 'high' && !task.completed);

    case 'completed':
      return tasks.filter((task) => task.completed);

    case 'all':
    default:
      return tasks;
  }
}

export function sortTasks(tasks, sortBy) {
  const copied = [...tasks];

  switch (sortBy) {
    case 'dueDate':
      return copied.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });

    case 'createdAt':
      return copied.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

    case 'priority':
      return copied.sort(
        (a, b) => (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0)
      );

    case 'alphabetical':
      return copied.sort((a, b) => a.title.localeCompare(b.title));

    default:
      return copied;
  }
}

export function getVisibleTasks(tasks, { view, searchQuery, statusFilter, priorityFilter, sortBy }) {
  const byView = filterTasksByView(tasks, view);

  const filtered = byView.filter(
    (task) =>
      matchesSearch(task, searchQuery) &&
      matchesStatus(task, statusFilter) &&
      matchesPriority(task, priorityFilter)
  );

  return sortTasks(filtered, sortBy);
}