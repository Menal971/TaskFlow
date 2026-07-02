import React from "react";

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-50 text-red-600 border-red-200";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-purple-50 text-purple-700 border-purple-200";
    }
  };

  return (
    <div className={`group flex items-center justify-between p-4 bg-white border rounded-2xl transition-all shadow-sm ${
      task.completed 
        ? "border-[#CEB2BD]/20 opacity-40 bg-white/50" 
        : "border-[#CEB2BD]/40 hover:border-[#8E7692]/40 hover:shadow-md"
    }`}>
      
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4 rounded border-[#CEB2BD] text-[#572E54] accent-[#572E54] focus:ring-0 focus:ring-offset-0 cursor-pointer transition-colors"
        />
        
        <div className="flex flex-col min-w-0">
          <h3 className={`text-xs font-bold tracking-wide text-[#572E54] truncate ${
            task.completed ? "line-through opacity-60" : ""
          }`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-[11px] text-[#572E54]/60 truncate max-w-md mt-0.5">
              {task.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 ml-4">
        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider border ${getPriorityBadge(task.priority)}`}>
          {task.priority}
        </span>

        <div className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(task)} className="p-1 rounded-lg text-[#572E54]/60 hover:text-[#572E54] hover:bg-[#f5ebe6] transition-all cursor-pointer text-xs">✏️</button>
          <button onClick={() => onDelete(task.id)} className="p-1 rounded-lg text-[#572E54]/60 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer text-xs">🗑️</button>
        </div>
      </div>

    </div>
  );
};

export default TaskItem;