import React, { useState, useEffect } from "react";

const toDateInputValue = (isoString) => {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10); // yyyy-mm-dd for <input type="date">
};

const TaskModal = ({ isOpen, onClose, onSave, editingTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority || "medium");
      setDueDate(toDateInputValue(editingTask.dueDate));
    } else {
      setTitle(""); setDescription(""); setPriority("medium");
      setDueDate(toDateInputValue(new Date().toISOString()));
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: editingTask ? editingTask.id : Date.now(),
      title, description, priority,
      completed: editingTask ? editingTask.completed : false,
      dueDate: dueDate ? new Date(dueDate).toISOString() : new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#572E54]/30 backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-300 animate-fade-in">
      
      {/* MODAL CONTAINER CARD */}
      <div className="bg-[#f5ebe6] w-full max-w-md rounded-3xl border border-[#CEB2BD] p-6 shadow-2xl transition-all duration-300 scale-100 transform motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95">
        
        {/* MODAL HEADER */}
        <div className="flex justify-between items-center mb-5 select-none">
          <h2 className="text-base font-bold tracking-tight text-[#572E54]">
            {editingTask ? "📝 Edit Task" : "✨ New Focus Target"}
          </h2>
          <button 
            onClick={onClose} 
            className="text-[#572E54]/40 hover:text-[#572E54] hover:bg-[#CEB2BD]/20 rounded-full w-6 h-6 flex items-center justify-center font-medium cursor-pointer transition-colors active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* INPUT FORM */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* TITLE INPUT */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50 select-none">Task Objective</label>
            <input
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What are you focusing on?"
              className="bg-white border border-[#CEB2BD]/60 rounded-xl px-4 py-2.5 text-xs text-[#572E54] focus:outline-none focus:border-[#572E54] focus:ring-2 focus:ring-[#572E54]/10 w-full shadow-inner transition-all duration-200"
              required
            />
          </div>

          {/* NOTES TEXTAREA */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50 select-none">Notes</label>
            <textarea
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add extra details..." 
              rows="3"
              className="bg-white border border-[#CEB2BD]/60 rounded-xl px-4 py-2.5 text-xs text-[#572E54] focus:outline-none focus:border-[#572E54] focus:ring-2 focus:ring-[#572E54]/10 w-full resize-none shadow-inner transition-all duration-200"
            />
          </div>

          {/* DUE DATE PICKER */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50 select-none">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-white border border-[#CEB2BD]/60 rounded-xl px-4 py-2.5 text-xs text-[#572E54] focus:outline-none focus:border-[#572E54] focus:ring-2 focus:ring-[#572E54]/10 w-full shadow-inner transition-all duration-200"
            />
          </div>

          {/* PRIORITY WEIGHT SELECTOR */}
          <div className="flex flex-col gap-1.5 mb-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50 select-none">Priority Weight</label>
            <div className="grid grid-cols-3 gap-2">
              {["low", "medium", "high"].map((p) => (
                <button
                  key={p} 
                  type="button" 
                  onClick={() => setPriority(p)}
                  className={`py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider border transition-all duration-200 cursor-pointer active:scale-95 ${
                    priority === p
                      ? p === "high" ? "bg-red-100 text-red-700 border-red-300 shadow-sm translate-y-0"
                        : p === "medium" ? "bg-amber-100 text-amber-800 border-amber-300 shadow-sm translate-y-0"
                        : "bg-purple-100 text-purple-800 border-purple-300 shadow-sm translate-y-0"
                      : "bg-white text-[#572E54]/40 border-[#CEB2BD]/40 hover:text-[#572E54] hover:border-[#CEB2BD] hover:-translate-y-0.5 shadow-sm"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* SUBMIT ACTIONS FOOTER */}
          <div className="flex justify-end gap-2.5 mt-2 pt-4 border-t border-[#CEB2BD]/30 select-none">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#572E54]/50 hover:text-[#572E54] hover:bg-[#CEB2BD]/10 rounded-xl transition-all active:scale-95"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="bg-[#572E54] hover:bg-[#432341] text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 hover:-translate-y-0.5"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
