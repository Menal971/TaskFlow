import React from "react";

const EmptyState = ({ onAddClick }) => {
  return (
    <div className="bg-[#f5ebe6]/60 p-8 rounded-2xl border border-[#CEB2BD]/30 text-center max-w-md mx-auto w-full my-2">
      <div className="text-4xl mb-3 select-none">🌸</div>
      <h3 className="text-sm font-bold text-[#572E54] mb-1">Your schedule is completely clear</h3>
      <p className="text-xs text-[#572E54]/60 mb-5 max-w-xs mx-auto leading-relaxed">
        No focus targets active right now. Add a brand new task to get organized!
      </p>
      <button 
        onClick={onAddClick}
        className="bg-[#572E54] hover:bg-[#8E7692] text-white font-bold text-xs uppercase tracking-wider py-2.5 px-5 rounded-xl transition-all shadow-sm cursor-pointer inline-flex items-center gap-2"
      >
        + Create A Task
      </button>
    </div>
  );
};

export default EmptyState;