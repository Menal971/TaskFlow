import React from "react";

const formatDueDate = (isoString) => {
  if (!isoString) return null;
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return null;

  const today = new Date();
  const isToday = d.toDateString() === today.toDateString();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const isTomorrow = d.toDateString() === tomorrow.toDateString();

  if (isToday) return "Today";
  if (isTomorrow) return "Tomorrow";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const isOverdue = (isoString, completed) => {
  if (!isoString || completed) return false;
  const d = new Date(isoString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
};

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-50 text-red-600 border-red-200 shadow-sm shadow-red-100";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-200 shadow-sm shadow-amber-100";
      default:
        return "bg-purple-50 text-purple-700 border-purple-200 shadow-sm shadow-purple-100";
    }
  };

  const dueLabel = formatDueDate(task.dueDate);
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <div className={`group flex items-center justify-between p-4 bg-white border rounded-2xl transition-all duration-300 ease-in-out ${
      task.completed 
        ? "border-[#CEB2BD]/20 opacity-40 bg-white/50 shadow-none scale-[0.99] translate-y-0" 
        : "border-[#CEB2BD]/40 hover:border-[#8E7692]/50 hover:shadow-md hover:-translate-y-0.5"
    }`}>
      
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4 rounded border-[#CEB2BD] text-[#572E54] accent-[#572E54] focus:ring-0 focus:ring-offset-0 cursor-pointer transition-transform duration-200 active:scale-75"
        />
        
        <div className="flex flex-col min-w-0">
          <h3 className={`text-xs font-bold tracking-wide text-[#572E54] truncate transition-all duration-300 ${
            task.completed ? "line-through opacity-40 text-gray-400" : ""
          }`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-[11px] truncate max-w-md mt-0.5 transition-all duration-300 ${
              task.completed ? "opacity-30 text-gray-400" : "text-[#572E54]/60"
            }`}>
              {task.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 ml-4">
        {dueLabel && (
          <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider border transition-all duration-300 ${
            overdue
              ? "bg-red-50 text-red-600 border-red-200"
              : "bg-[#f5ebe6] text-[#572E54]/70 border-[#CEB2BD]/40"
          }`}>
            {overdue ? "⏰ " : "📅 "}{dueLabel}
          </span>
        )}

        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider border transition-all duration-300 transform group-hover:scale-102 ${getPriorityBadge(task.priority)}`}>
          {task.priority}
        </span>

        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button 
            onClick={() => onEdit(task)} 
            className="p-1.5 rounded-lg text-[#572E54]/60 hover:text-[#572E54] hover:bg-[#f5ebe6] transition-all cursor-pointer text-xs active:scale-90"
            title="Edit Task"
          >
            ✏️
          </button>
          <button 
            onClick={() => onDelete(task.id)} 
            className="p-1.5 rounded-lg text-[#572E54]/60 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer text-xs active:scale-90"
            title="Delete Task"
          >
            🗑️
          </button>
        </div>
      </div>

    </div>
  );
};

export default TaskItem;
