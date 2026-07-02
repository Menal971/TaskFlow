import { useMemo, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { seedTasks } from '../data/seedTasks';
import { getVisibleTasks } from '../utils/taskFilters';
import { getTaskMetrics } from '../utils/taskMetrics';

const STORAGE_KEY = 'task-manager-tasks';

function normalizeTask(task) {
  const now = new Date().toISOString();

  return {
    id: task.id || crypto.randomUUID(),
    title: task.title?.trim() || '',
    description: task.description?.trim() || '',
    status: task.status || 'todo',
    priority: task.priority || 'medium',
    dueDate: task.dueDate || '',
    createdAt: task.createdAt || now,
    updatedAt: now,
    completed: task.completed ?? task.status === 'completed',
    category: task.category?.trim() || '',
    tags: Array.isArray(task.tags) ? task.tags : [],
  };
}

export function useTasks(currentView = 'all') {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, seedTasks);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const visibleTasks = useMemo(() => {
    return getVisibleTasks(tasks, {
      view: currentView,
      searchQuery,
      statusFilter,
      priorityFilter,
      sortBy,
    });
  }, [tasks, currentView, searchQuery, statusFilter, priorityFilter, sortBy]);

  const metrics = useMemo(() => getTaskMetrics(tasks), [tasks]);

  const addTask = (taskData) => {
    const newTask = normalizeTask(taskData);
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    let updatedTask = null;

    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;

        updatedTask = normalizeTask({
          ...task,
          ...updates,
          id: task.id,
          createdAt: task.createdAt,
          completed:
            updates.completed ??
            (updates.status ? updates.status === 'completed' : task.completed),
        });

        return updatedTask;
      })
    );

    return updatedTask;
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;

        const completed = !task.completed;

        return {
          ...task,
          completed,
          status: completed ? 'completed' : 'todo',
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const clearCompletedTasks = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const resetToSeedTasks = () => {
    setTasks(seedTasks);
  };

  return {
    tasks,
    visibleTasks,
    metrics,

    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,

    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    clearCompletedTasks,
    resetToSeedTasks,
  };
}