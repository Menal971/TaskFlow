import { isTaskOverdue, isTaskDueToday } from './dateHelpers';

export function getTaskMetrics(tasks = []) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.filter((task) => !task.completed).length;
  const overdue = tasks.filter((task) => isTaskOverdue(task)).length;
  const dueToday = tasks.filter((task) => isTaskDueToday(task) && !task.completed).length;
  const highPriority = tasks.filter(
    (task) => task.priority === 'high' && !task.completed
  ).length;

  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    pending,
    overdue,
    dueToday,
    highPriority,
    completionRate,
  };
}