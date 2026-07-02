import React from "react";

const priorityStyles = {
  low: 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  high: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};

const statusStyles = {
  todo: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  'in-progress': 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
};

const Badge = ({
  children,
  variant = 'neutral',
  tone = 'default',
  className = '',
}) => {
  let toneClass =
    'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300';

  if (variant === 'priority') {
    toneClass = priorityStyles[tone] || priorityStyles.medium;
  }

  if (variant === 'status') {
    toneClass = statusStyles[tone] || statusStyles.todo;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;