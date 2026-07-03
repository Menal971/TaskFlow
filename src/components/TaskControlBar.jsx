import React from "react";

const TaskControlBar = ({ filter, setFilter, onAddClick }) => {
  const getBtnClass = (active) =>
    `px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer active:scale-95 ${
      active
        ? "bg-[#572E54] text-white border-[#572E54] shadow-md translate-y-0"
        : "bg-white text-[#572E54]/60 hover:text-[#572E54] border-[#CEB2BD]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5"
    }`;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full select-none">
      {/* FILTER BUTTONS */}
      <div className="flex items-center gap-2">
        <button onClick={() => setFilter("all")} className={getBtnClass(filter === "all")}>All</button>
        <button onClick={() => setFilter("active")} className={getBtnClass(filter === "active")}>Active</button>
        <button onClick={() => setFilter("completed")} className={getBtnClass(filter === "completed")}>Completed</button>
      </div>

      {/* PRIMARY ADD TASK BUTTON */}
      <button
        onClick={onAddClick}
        className="bg-[#572E54] hover:bg-[#432341] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
      >
        <span className="text-sm transition-transform duration-200 group-hover:rotate-90">+</span> Add New Task
      </button>
    </div>
  );
};

export default TaskControlBar;