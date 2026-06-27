import React, { useState } from 'react';
import { FocusWindow } from '../types';
import { Clock, Plus, Zap, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

interface SidebarProps {
  focusWindows: FocusWindow[];
  onAddFocusWindow: (title: string, startTime: string, endTime: string) => void;
  onSelectFocusWindow: (id: string) => void;
  activeWindowId: string;
  focusProgress: number; // 0 to 100 representing productivity streak or current metrics
  completedCount: number;
  failedCount: number;
  totalStakesValue: string;
}

export default function Sidebar({
  focusWindows,
  onAddFocusWindow,
  onSelectFocusWindow,
  activeWindowId,
  focusProgress,
  completedCount,
  failedCount,
  totalStakesValue,
}: SidebarProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newStart, setNewStart] = useState('17:00');
  const [newEnd, setNewEnd] = useState('20:00');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddFocusWindow(newTitle, newStart, newEnd);
    setNewTitle('');
    setShowAddForm(false);
  };

  return (
    <aside className="w-full lg:w-80 flex-shrink-0 border-r border-cyber-border bg-cyber-slate p-6 flex flex-col gap-6 overflow-y-auto">
      {/* 1. SYNDICATE HEALTH RADAR */}
      <div className="cyber-panel p-4 neon-glow-purple flex flex-col gap-3 relative">
        <div className="flex items-center justify-between border-b border-cyber-border/40 pb-2">
          <span className="font-display font-semibold text-xs tracking-wider uppercase text-gray-400">Syndicate Health</span>
          <span className="text-[10px] font-mono text-cyber-lime bg-cyber-lime/10 px-1.5 py-0.5 rounded border border-cyber-lime/30">ONLINE</span>
        </div>

        {/* Circular Progress Display */}
        <div className="flex items-center gap-4 py-1">
          <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-4 border-cyber-border">
            {/* SVG circle logic for dynamic neon ring progress */}
            <svg className="absolute -rotate-90 w-16 h-16">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke={focusProgress > 60 ? '#00f0ff' : '#ff2a85'}
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={163.3}
                strokeDashoffset={163.3 - (163.3 * focusProgress) / 100}
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <span className="text-sm font-mono font-bold text-white z-10">{focusProgress}%</span>
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-semibold text-white truncate">Focus Alignment Rating</h4>
            <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">
              {focusProgress >= 80 
                ? 'Excellent. Anti-procrastination shields fully aligned.'
                : focusProgress >= 50
                ? 'Warning: Slight attention slippage. Perimeter sensitive.'
                : 'CRITICAL SHIELD GAP: Engage focus stakes immediately.'}
            </p>
          </div>
        </div>

        {/* Accountability Stat Breakdown */}
        <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-cyber-border/40 text-center font-mono">
          <div className="bg-cyber-dark/40 p-1.5 rounded border border-cyber-border/30">
            <span className="text-[9px] text-gray-500 uppercase block">Cleared</span>
            <span className="text-xs font-bold text-cyber-green">{completedCount}</span>
          </div>
          <div className="bg-cyber-dark/40 p-1.5 rounded border border-cyber-border/30">
            <span className="text-[9px] text-gray-500 uppercase block">At Risk</span>
            <span className="text-xs font-bold text-cyber-pink">{failedCount}</span>
          </div>
          <div className="bg-cyber-dark/40 p-1.5 rounded border border-cyber-border/30">
            <span className="text-[9px] text-gray-500 uppercase block">Escrows</span>
            <span className="text-xs font-bold text-cyber-purple truncate block max-w-full">{totalStakesValue || '$0'}</span>
          </div>
        </div>
      </div>

      {/* 2. FOCUS WINDOW PLANNER */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-xs tracking-wider uppercase text-gray-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cyber-purple" /> Active Focus Windows
          </h3>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            id="toggle-add-focus-window-btn"
            className="p-1 rounded bg-cyber-dark border border-cyber-border hover:border-cyber-purple hover:text-cyber-purple transition-all text-gray-400"
            title="Configure Focus Window"
          >
            <Plus className={`w-3.5 h-3.5 transform transition-transform ${showAddForm ? 'rotate-45' : ''}`} />
          </button>
        </div>

        {/* Add focus window form */}
        {showAddForm && (
          <form onSubmit={handleSubmit} className="bg-cyber-dark/60 border border-cyber-purple/30 rounded-lg p-3 flex flex-col gap-2 animate-fadeIn">
            <div>
              <label className="text-[9px] font-mono uppercase text-gray-400 block mb-1">Window Title</label>
              <input
                type="text"
                placeholder="e.g. Code Review Blitz"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-cyber-dark border border-cyber-border rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-cyber-purple"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[9px] font-mono uppercase text-gray-400 block mb-1">Start Time</label>
                <input
                  type="time"
                  value={newStart}
                  onChange={(e) => setNewStart(e.target.value)}
                  className="w-full bg-cyber-dark border border-cyber-border rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-cyber-purple"
                />
              </div>
              <div>
                <label className="text-[9px] font-mono uppercase text-gray-400 block mb-1">End Time</label>
                <input
                  type="time"
                  value={newEnd}
                  onChange={(e) => setNewEnd(e.target.value)}
                  className="w-full bg-cyber-dark border border-cyber-border rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-cyber-purple"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-1 bg-cyber-purple text-white rounded font-mono text-xs py-1.5 hover:bg-cyber-purple/80 transition-all font-semibold"
            >
              INITIALIZE GATE
            </button>
          </form>
        )}

        {/* List of active windows */}
        <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
          {focusWindows.map((window) => {
            const isSelected = window.id === activeWindowId;
            return (
              <div
                key={window.id}
                onClick={() => onSelectFocusWindow(window.id)}
                className={`p-3 rounded-lg border transition-all duration-200 cursor-pointer flex flex-col gap-1 relative overflow-hidden group ${
                  isSelected
                    ? 'bg-cyber-purple/10 border-cyber-purple neon-glow-purple'
                    : 'bg-cyber-dark/40 border-cyber-border hover:border-gray-600'
                }`}
              >
                {/* Active scanline visual indicator */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-1 h-full bg-cyber-purple animate-pulse" />
                )}
                
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-white truncate max-w-[150px]">{window.title}</span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-cyber-purple/20 text-cyber-purple' : 'bg-cyber-dark text-gray-500'
                  }`}>
                    {window.startTime} - {window.endTime}
                  </span>
                </div>

                <p className="text-[10px] text-gray-500 group-hover:text-gray-400 transition-colors">
                  {isSelected ? '⚡ Gate open. Focus shielding active.' : 'Idle gate. Click to transition focus.'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. SHIELD COMPLIANCE AUDIT */}
      <div className="mt-auto border-t border-cyber-border/40 pt-4 text-[10px] font-mono text-gray-400 leading-normal flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-cyber-green">
          <ShieldCheck className="w-3.5 h-3.5 text-cyber-green" />
          <span className="font-semibold uppercase tracking-wider text-[9px]">COMPLIANCE SHIELD ACTIVE</span>
        </div>
        <p className="text-gray-500">
          The Syndicate monitors activity patterns on deep work gates. Procrastination trigger stakes are secured in escrow contracts.
        </p>
      </div>
    </aside>
  );
}
