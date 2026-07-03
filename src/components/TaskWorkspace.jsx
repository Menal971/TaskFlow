import React, { useState } from "react";
import TaskList from "./TaskList";
import TaskControlBar from "./TaskControlBar";
import TaskModal from "./TaskModal";
import EmptyState from "./EmptyState";

const TaskWorkspace = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // <-- Added Search State

  const handleSaveTask = (task) => {
    setTasks((prev) => {
      const exists = prev.find((t) => t.id === task.id);
      if (exists) return prev.map((t) => (t.id === task.id ? task : t));
      return [...prev, task];
    });
  };
  const handleDelete = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const handleToggle = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };
  const handleEdit = (task) => { setEditingTask(task); setIsModalOpen(true); };

  // Updated filtering logic evaluating both status tabs and the text search query
  const filteredTasks = tasks.filter((task) => {
    if (!task) return false;
    
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);

    const titleText = (task.title || "").toLowerCase();
    const descText = (task.description || "").toLowerCase();
    const queryText = (searchQuery || "").toLowerCase();

    const matchesSearch = titleText.includes(queryText) || descText.includes(queryText);

    return matchesFilter && matchesSearch;
  });

  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-[#E2D2C8] text-[#572E54] flex p-4 lg:p-6 antialiased font-sans gap-4 selection:bg-[#572E54]/20">
      
      {/* LEFT SIDEBAR */}
      <aside className="w-64 bg-[#CEB2BD]/40 rounded-3xl p-6 flex flex-col justify-between hidden md:flex border border-[#CEB2BD]/60 backdrop-blur-sm">
        <div className="flex flex-col gap-8">
          {/* BRAND LOGO AREA */}
          <div className="flex items-center gap-3 px-1 group cursor-pointer">
            <div className="w-8 h-8 rounded-xl bg-[#572E54] flex items-center justify-center text-white text-sm font-bold transition-all duration-300 group-hover:rotate-12 shadow-sm">TF</div>
            <h1 className="text-lg font-bold tracking-tight text-[#572E54]">TaskFlow</h1>
          </div>
          
          {/* PROFILE CARD */}
          <div className="flex items-center gap-3 bg-[#CEB2BD]/30 p-3 rounded-2xl border border-[#CEB2BD]/40 transition-all duration-300 hover:shadow-md hover:bg-[#CEB2BD]/50 hover:-translate-y-0.5">
            <div className="w-10 h-10 rounded-full bg-[#8E7692] flex items-center justify-center text-xl shadow-sm animate-pulse">🧑‍💻</div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-[#572E54] truncate">Menal Abdulkadir</h4>
              <p className="text-[10px] text-[#572E54]/60 font-medium">Workspace Owner</p>
            </div>
          </div>

          <nav className="flex flex-col gap-1.5">
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#f5ebe6] text-[#572E54] font-bold text-xs uppercase tracking-wider text-left border border-[#CEB2BD]/40 shadow-sm transition-all active:scale-98">🎛️ Dashboard</button>
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[#572E54]/60 hover:text-[#572E54] hover:bg-[#f5ebe6]/50 font-bold text-xs uppercase tracking-wider text-left transition-all duration-200 hover:translate-x-1 active:scale-98">📅 Schedule</button>
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[#572E54]/60 hover:text-[#572E54] hover:bg-[#f5ebe6]/50 font-bold text-xs uppercase tracking-wider text-left transition-all duration-200 hover:translate-x-1 active:scale-98">💬 Messages</button>
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[#572E54]/60 hover:text-[#572E54] hover:bg-[#f5ebe6]/50 font-bold text-xs uppercase tracking-wider text-left transition-all duration-200 hover:translate-x-1 active:scale-98">⚙️ Settings</button>
          </nav>
        </div>
        <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-700/70 hover:text-red-700 font-bold text-xs uppercase tracking-wider text-left transition-all duration-200 hover:bg-red-50/30 active:scale-98">🚪 Log out</button>
      </aside>

      {/* CENTER & RIGHT CONTENT FRAMEWORK */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4">
        
        {/* MAIN CENTER CONTENT SPACE */}
        <main className="flex-1 flex flex-col gap-4">
          
          {/* HEADER AND ACTIVE OPERATIONAL SEARCH INPUT */}
          <div className="bg-[#CEB2BD]/30 backdrop-blur-md px-6 py-4 rounded-3xl border border-[#CEB2BD]/50 flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-sm">
            <h2 className="text-xl font-extrabold tracking-tight text-[#572E54] tracking-wide">WELCOME BACK!</h2>
            <div className="flex items-center gap-3">
              <div className="relative group">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs select-none pointer-events-none">🔍</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..."
                  className="bg-[#f5ebe6] pl-9 pr-8 py-1.5 rounded-full border border-[#CEB2BD]/40 text-xs font-semibold text-[#572E54] w-48 shadow-inner focus:outline-none focus:border-[#572E54]/40 transition-all duration-300"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#572E54]/40 hover:text-[#572E54]"
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="w-8 h-8 rounded-full bg-[#CEB2BD]/50 flex items-center justify-center text-xs text-[#572E54] font-bold shadow-sm cursor-pointer hover:bg-[#CEB2BD]/70 active:scale-90 transition-all">🔔</div>
            </div>
          </div>

          {/* TWO-COLUMN INFO ROWS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#CEB2BD]/40 p-4 rounded-3xl border border-[#CEB2BD]/40 flex flex-col gap-3 transition-all duration-300 hover:shadow-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#572E54]/60">Project Stakeholders</h4>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5 bg-[#f5ebe6]/60 p-2 rounded-xl border border-[#CEB2BD]/20 transition-all duration-200 hover:bg-[#f5ebe6] hover:translate-x-0.5"><div className="w-6 h-6 rounded-full bg-[#572E54] text-white text-[10px] flex items-center justify-center font-bold">OM</div><span className="text-xs font-semibold text-[#572E54]">Olivia Miller (Lead Evaluator)</span></div>
                <div className="flex items-center gap-2.5 bg-[#f5ebe6]/60 p-2 rounded-xl border border-[#CEB2BD]/20 transition-all duration-200 hover:bg-[#f5ebe6] hover:translate-x-0.5"><div className="w-6 h-6 rounded-full bg-[#8E7692] text-white text-[10px] flex items-center justify-center font-bold">LG</div><span className="text-xs font-semibold text-[#572E54]">Liam Garcia (Project Advisor)</span></div>
              </div>
            </div>

            <div className="bg-[#CEB2BD]/40 p-4 rounded-3xl border border-[#CEB2BD]/40 flex flex-col gap-3 transition-all duration-300 hover:shadow-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#572E54]/60">Milestones & Deadlines</h4>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5 bg-[#f5ebe6]/60 p-2 rounded-xl border border-[#CEB2BD]/20 transition-all duration-200 hover:bg-[#f5ebe6] hover:translate-x-0.5"><span className="text-xs font-semibold text-[#572E54] truncate">🤖 Core Architecture Review</span></div>
                <div className="flex items-center gap-2.5 bg-[#f5ebe6]/60 p-2 rounded-xl border border-[#CEB2BD]/20 transition-all duration-200 hover:bg-[#f5ebe6] hover:translate-x-0.5"><span className="text-xs font-semibold text-[#572E54] truncate">🚀 Cross-Platform Integration Build</span></div>
              </div>
            </div>
          </div>

          {/* NEW: METRICS SECTION PLACED IN THE MIDDLE ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Sprint Progress Gauge */}
            <div className="bg-[#f5ebe6] p-4 rounded-2xl border border-[#CEB2BD]/30 shadow-sm text-center flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#572E54]/50">Sprint Progress</span>
              <div className="relative w-14 h-14 flex items-center justify-center rounded-full border-4 border-[#8E7692]/20 border-t-[#8E7692] transform transition-transform duration-500 hover:rotate-180">
                <span className="text-xs font-extrabold text-[#572E54] transform transition-transform duration-500 hover:-rotate-180">88%</span>
              </div>
            </div>

            {/* Task Efficiency Gauge */}
            <div className="bg-[#f5ebe6] p-4 rounded-2xl border border-[#CEB2BD]/30 shadow-sm text-center flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#572E54]/50">Task Efficiency</span>
              <div className="relative w-14 h-14 flex items-center justify-center rounded-full border-4 border-[#8E7692]/20 border-t-[#CEB2BD]">
                <span className="text-xs font-extrabold text-[#572E54]">
                  {tasks.length ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0}%
                </span>
              </div>
            </div>

            {/* Target Completion Gauge */}
            <div className="bg-[#f5ebe6] p-4 rounded-2xl border border-[#CEB2BD]/30 shadow-sm text-center flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#572E54]/50">Target Completion</span>
              <div className="relative w-14 h-14 flex items-center justify-center rounded-full border-4 border-[#8E7692]/20 border-t-[#572E54] transform transition-transform duration-500 hover:rotate-90">
                <span className="text-xs font-extrabold text-[#572E54]">92%</span>
              </div>
            </div>
          </div>

          {/* TASK LIST PANEL */}
          <div className="bg-[#CEB2BD]/40 p-5 rounded-3xl border border-[#CEB2BD]/40 flex flex-col gap-5 flex-1 transition-all duration-300">
            <TaskControlBar filter={filter} setFilter={setFilter} onAddClick={() => { setEditingTask(null); setIsModalOpen(true); }} />
            
            <div className="flex-1 flex flex-col justify-center">
              {filteredTasks.length === 0 ? (
                <EmptyState onAddClick={() => setIsModalOpen(true)} />
              ) : (
                <TaskList tasks={filteredTasks} onToggle={handleToggle} onEdit={handleEdit} onDelete={handleDelete} />
              )}
            </div>
          </div>

        </main>

        {/* RIGHT SIDEBAR - NOW CONTAINER FOR THE CALENDAR */}
        <aside className="w-full lg:w-72 bg-[#CEB2BD]/40 rounded-3xl border border-[#CEB2BD]/40 flex flex-col justify-between overflow-hidden shadow-sm">
          <div className="flex flex-col gap-4 w-full p-4">
            
            {/* TIMELINE SYNC CALENDAR COMPONENT CARD */}
            <div className="bg-[#f5ebe6] p-4 rounded-2xl border border-[#CEB2BD]/30 shadow-sm">
              <div className="flex justify-between items-center mb-3 px-1">
                <span className="text-xs font-bold text-[#572E54] cursor-pointer hover:opacity-80 transition-opacity">‹ &nbsp; July 2026 &nbsp; ›</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#572E54]/40">Timeline Sync</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#572E54]/40 mb-2">
                <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day) => (
                  <span 
                    key={day} 
                    className={`text-[10px] font-bold py-1.5 rounded-lg border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      day === 3 
                        ? "bg-[#572E54] text-white border-[#572E54] shadow-sm hover:scale-105 active:scale-95" 
                        : "text-[#572E54]/70 bg-[#f5ebe6] border-transparent hover:border-[#CEB2BD] hover:bg-white active:scale-90"
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>

            {/* UPCOMING DAILY EVENTS HOURLY SLOTS */}
            <div className="flex flex-col gap-2 w-full">
              <div className="bg-white/80 p-3 rounded-xl border border-[#CEB2BD]/30 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <p className="text-[10px] font-bold text-[#8E7692]">09:30 AM</p>
                <p className="text-xs font-bold text-[#572E54] truncate">UI Architecture Review</p>
              </div>
              <div className="bg-[#8E7692] p-3 rounded-xl border border-[#8E7692] shadow-sm text-white transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <p className="text-[10px] font-bold opacity-70">04:00 PM</p>
                <p className="text-xs font-bold truncate">System Pipeline Sync</p>
              </div>
            </div>
            
          </div>

          <div className="p-3 bg-[#572E54] text-center w-full relative group overflow-hidden">
            <div className="absolute inset-0 bg-[#8E7692] translate-y-full transition-transform duration-300 group-hover:translate-y-0"></div>
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-[#E2D2C8] uppercase tracking-widest">Workspace Status</span>
              <p className="text-xs font-bold text-white mt-0.5">Fully Functional</p>
            </div>
          </div>
        </aside>

      </div>

      <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveTask} editingTask={editingTask} />
    </div>
  );
};
export default TaskWorkspace; 