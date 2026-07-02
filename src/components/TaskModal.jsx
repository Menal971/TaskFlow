import React, { useState, useEffect } from "react";

const TaskModal = ({ isOpen, onClose, onSave, editingTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority || "medium");
    } else {
      setTitle(""); setDescription(""); setPriority("medium");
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
      dueDate: editingTask ? editingTask.dueDate : new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#572E54]/30 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#f5ebe6] w-full max-w-md rounded-3xl border border-[#CEB2BD] p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-base font-bold tracking-tight text-[#572E54]">
            {editingTask ? "📝 Edit Task" : "✨ New Focus Target"}
          </h2>
          <button onClick={onClose} className="text-[#572E54]/40 hover:text-[#572E54] font-medium p-1 cursor-pointer">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50">Task Objective</label>
            <input
              type="text" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="What are you focusing on?"
              className="bg-white border border-[#CEB2BD]/60 rounded-xl px-4 py-2.5 text-xs text-[#572E54] focus:outline-none focus:border-[#572E54] w-full shadow-inner"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50">Notes</label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Add extra details..." rows="3"
              className="bg-white border border-[#CEB2BD]/60 rounded-xl px-4 py-2.5 text-xs text-[#572E54] focus:outline-none focus:border-[#572E54] w-full resize-none shadow-inner"
            />
          </div>

          <div className="flex flex-col gap-1.5 mb-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#572E54]/50">Priority Weight</label>
            <div className="grid grid-cols-3 gap-2">
              {["low", "medium", "high"].map((p) => (
                <button
                  key={p} type="button" onClick={() => setPriority(p)}
                  className={`py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
                    priority === p
                      ? p === "high" ? "bg-red-100 text-red-700 border-red-300"
                        : p === "medium" ? "bg-amber-100 text-amber-800 border-amber-300"
                        : "bg-purple-100 text-purple-800 border-purple-300"
                      : "bg-white text-[#572E54]/40 border-[#CEB2BD]/40"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2.5 mt-2 pt-4 border-t border-[#CEB2BD]/30">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#572E54]/50 hover:text-[#572E54]">Cancel</button>
            <button type="submit" className="bg-[#572E54] hover:bg-[#8E7692] text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm">Confirm</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;