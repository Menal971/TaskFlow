import React from "react";

const EmptyState = ({ onAddClick }) => {
  return (
    <div className="bg-[#f5ebe6]/60 p-8 rounded-2xl border border-[#CEB2BD]/30 text-center max-w-md mx-auto w-full my-2 transition-all duration-300 hover:shadow-md select-none">
      {/* ANIMATED FLOWER ICON */}
      <div className="text-4xl mb-4 inline-block animate-bounce [animation-duration:2s]">🌸</div>
      
      <h3 className="text-sm font-bold text-[#572E54] mb-1 tracking-wide">
        Your schedule is completely clear
      </h3>
      
      <p className="text-xs text-[#572E54]/60 mb-5 max-w-xs mx-auto leading-relaxed">
        No focus targets active right now. Add a brand new task to get organized!
      </p>
      
      {/* TACTILE CALL TO ACTION BUTTON */}
      <button 
        onClick={onAddClick}
        className="bg-[#572E54] hover:bg-[#432341] text-white font-bold text-xs uppercase tracking-wider py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer inline-flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
      >
        <span>+</span> Create A Task
      </button>
    </div>
  );
};

export default EmptyState;