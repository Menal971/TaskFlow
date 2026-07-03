import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onToggle, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col gap-3 w-full max-w-xl mx-auto my-4 transition-all duration-300">
      
      {/* Dynamic Count Header */}
      <div className="flex justify-between items-center px-1 mb-1 select-none">
        <span className="text-xs font-bold uppercase tracking-wider text-[#572E54]/60">
          Your Focus Items
        </span>
        <span className="text-xs font-extrabold bg-[#572E54] px-2.5 py-0.5 rounded-full text-white shadow-sm transition-all duration-300 transform hover:scale-105">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </span>
      </div>

      {/* Task Rows Stack */}
      <div className="flex flex-col gap-2.5 transition-all duration-300">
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