import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onToggle, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col gap-3 w-full max-w-xl mx-auto my-4 animate-fade-in">
      
      {/* Dynamic Count Header */}
      <div className="flex justify-between items-center px-1 mb-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#fcfaf2]/40">
          Your Focus Items
        </span>
        <span className="text-xs font-bold bg-[#150e0c] border border-emerald-900/20 px-2.5 py-0.5 rounded-full text-emerald-400 shadow-sm">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </span>
      </div>

      {/* Task Rows Stack */}
      <div className="flex flex-col gap-2.5">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      
    </div>
  );
};

export default TaskList;