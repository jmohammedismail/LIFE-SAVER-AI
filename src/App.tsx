import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProactiveDashboard from './components/ProactiveDashboard';
import StakeManager from './components/StakeManager';
import LiveStatus from './components/LiveStatus';
import ChaosSimulator from './components/ChaosSimulator';

import { Task, FocusWindow, AILog, Stake } from './types';
import { INITIAL_FOCUS_WINDOWS, INITIAL_TASKS, INITIAL_AI_LOGS } from './data';
import { Target, ShieldAlert, Hourglass, Bot, Terminal, HelpCircle, LayoutDashboard, Coins, Activity } from 'lucide-react';

export default function App() {
  // Global States loaded from local storage or defaults
  const [focusWindows, setFocusWindows] = useState<FocusWindow[]>(() => {
    const saved = localStorage.getItem('syndicate_windows');
    return saved ? JSON.parse(saved) : INITIAL_FOCUS_WINDOWS;
  });

  const [activeWindowId, setActiveWindowId] = useState<string>(() => {
    const saved = localStorage.getItem('syndicate_active_window_id');
    return saved || 'fw-3';
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('syndicate_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [aiLogs, setAiLogs] = useState<AILog[]>(() => {
    const saved = localStorage.getItem('syndicate_logs');
    return saved ? JSON.parse(saved) : INITIAL_AI_LOGS;
  });

  const [lockdownActive, setLockdownActive] = useState<boolean>(() => {
    return localStorage.getItem('syndicate_lockdown') === 'true';
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'stakes' | 'chaos' | 'companion'>('dashboard');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'alert' | 'info' } | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('syndicate_windows', JSON.stringify(focusWindows));
  }, [focusWindows]);

  useEffect(() => {
    localStorage.setItem('syndicate_active_window_id', activeWindowId);
  }, [activeWindowId]);

  useEffect(() => {
    localStorage.setItem('syndicate_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('syndicate_logs', JSON.stringify(aiLogs));
  }, [aiLogs]);

  useEffect(() => {
    localStorage.setItem('syndicate_lockdown', String(lockdownActive));
  }, [lockdownActive]);

  // Alert dismisser
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Log logger helper
  const handleAddLog = (
    message: string,
    type: 'system' | 'guard' | 'compile' | 'social',
    status: 'idle' | 'running' | 'success' | 'alert'
  ) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: AILog = {
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp,
      type,
      message,
      status,
    };
    setAiLogs((prev) => [...prev, newLog]);
  };

  const handleClearLogs = () => {
    setAiLogs([]);
  };

  // Focus progress calculation
  // Percentage of completed microsteps in the active focus window
  const activeTasks = tasks.filter((t) => t.focusWindowId === activeWindowId);
  const totalSteps = activeTasks.reduce((acc, t) => acc + t.microSteps.length, 0);
  const completedSteps = activeTasks.reduce((acc, t) => acc + t.microSteps.filter((s) => s.completed).length, 0);
  const focusProgress = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  // Global variables
  const completedCount = tasks.filter((t) => t.completed).length;
  const failedCount = tasks.filter((t) => !t.completed && t.stake !== null).length;
  const totalStakesSum = tasks
    .filter((t) => !t.completed && t.stake !== null && t.stake?.type === 'financial')
    .reduce((acc, t) => {
      const valueStr = t.stake?.penaltyValue || '0';
      const num = parseFloat(valueStr.replace(/[^0-9.]/g, '')) || 0;
      return acc + num;
    }, 0);

  const activeWindowName = focusWindows.find((w) => w.id === activeWindowId)?.title || 'No Block Active';

  // Toggle lockdown Mode
  const handleToggleLockdown = () => {
    const nextState = !lockdownActive;
    setLockdownActive(nextState);
    if (nextState) {
      handleAddLog('Secure System Lockdown enabled: All secondary browser frames placed in quarantine.', 'guard', 'alert');
      setNotification({ message: 'SYSTEM LOCKDOWN INITIATED: Digital guard rails fully active.', type: 'alert' });
    } else {
      handleAddLog('System Lockdown disengaged: Manual authorization overrides received.', 'system', 'success');
      setNotification({ message: 'Lockdown overridden. Shielding parameters normalized.', type: 'info' });
    }
  };

  // Add Focus Window
  const handleAddFocusWindow = (title: string, startTime: string, endTime: string) => {
    const newWindow: FocusWindow = {
      id: `fw-${Date.now()}`,
      title,
      startTime,
      endTime,
      isActive: false,
    };
    setFocusWindows((prev) => [...prev, newWindow]);
    handleAddLog(`Focus block compiled: "${title}" gateway ready at ${startTime}.`, 'system', 'success');
    setNotification({ message: `Focus block "${title}" scheduled.`, type: 'success' });
  };

  // Change Focus Window
  const handleSelectFocusWindow = (id: string) => {
    setActiveWindowId(id);
    const win = focusWindows.find((w) => w.id === id);
    if (win) {
      handleAddLog(`Transferred focal matrix to focus window: "${win.title}"`, 'system', 'success');
      setNotification({ message: `Switched focus block to "${win.title}".`, type: 'info' });
    }
  };

  // Add Task
  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    handleAddLog(`Task execution protocol compiled: "${newTask.title}"`, 'compile', 'success');
    setNotification({ message: `Added deliverable task: ${newTask.title}`, type: 'success' });
  };

  // Delete Task
  const handleDeleteTask = (id: string) => {
    const taskToDelete = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (taskToDelete) {
      handleAddLog(`Task protocol decommissioned: "${taskToDelete.title}"`, 'system', 'success');
      setNotification({ message: `Decommissioned task deliverable.`, type: 'info' });
    }
  };

  // Toggle Microstep Complete
  const handleToggleMicroStep = (taskId: string, stepId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => {
        if (t.id === taskId) {
          const updatedSteps = t.microSteps.map((s) => {
            if (s.id === stepId) {
              const nextCompleted = !s.completed;
              handleAddLog(
                `Microstep ${nextCompleted ? 'cleared' : 'reopened'}: "${s.text}" on deliverable "${t.title}"`,
                'compile',
                nextCompleted ? 'success' : 'running'
              );
              return { ...s, completed: nextCompleted };
            }
            return s;
          });

          // If all microsteps completed, auto-complete the task!
          const allDone = updatedSteps.length > 0 && updatedSteps.every((s) => s.completed);
          if (allDone && !t.completed) {
            handleAddLog(`Deliverable cleared: "${t.title}". Escrow released.`, 'system', 'success');
            setNotification({ message: `Deliverable cleared! Accountability escrow released safely.`, type: 'success' });
          }

          return {
            ...t,
            microSteps: updatedSteps,
            completed: allDone,
          };
        }
        return t;
      })
    );
  };

  // Toggle Entire Task Complete
  const handleToggleTaskComplete = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => {
        if (t.id === taskId) {
          const nextCompleted = !t.completed;
          handleAddLog(
            `Deliverable manual status update: "${t.title}" -> ${nextCompleted ? 'VERIFIED DONE' : 'REOPENED'}`,
            'system',
            nextCompleted ? 'success' : 'running'
          );

          // If marking complete, complete all micro-steps as well
          const updatedSteps = t.microSteps.map((s) => ({
            ...s,
            completed: nextCompleted,
          }));

          if (nextCompleted) {
            setNotification({ message: `Deliverable manually finalized. Escrow cleared.`, type: 'success' });
          }

          return {
            ...t,
            completed: nextCompleted,
            microSteps: updatedSteps,
          };
        }
        return t;
      })
    );
  };

  // Assign Stake
  const handleAssignStake = (taskId: string, stake: Stake) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          handleAddLog(`Secured accountability stake "${stake.name}" to task "${t.title}"`, 'system', 'success');
          return { ...t, stake };
        }
        return t;
      })
    );
  };

  // Deactivate Stake / Clear Stake
  const handleDeactivateStake = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          if (t.stake) {
            handleAddLog(`Accountability contract overridden: Released "${t.stake.name}" from "${t.title}"`, 'system', 'success');
            setNotification({ message: 'Forgiveness protocol activated. Escrow stake refunded.', type: 'info' });
          }
          return { ...t, stake: null };
        }
        return t;
      })
    );
  };

  // Simulate Procrastination Loss Event
  const handleTriggerMockFailure = (taskId: string) => {
    const targetTask = tasks.find((t) => t.id === taskId);
    if (!targetTask || !targetTask.stake) return;

    handleAddLog(`STRIKE TIMEOUT: Focus block deadline expired for "${targetTask.title}"`, 'social', 'alert');
    handleAddLog(`AUTOMATED ACTION: Debited ${targetTask.stake.penaltyValue} of accountability funds to charity.`, 'social', 'alert');
    handleAddLog(`WEBHOOK TELEMETRY: Published shame broadcast: "Failed Deliverable: ${targetTask.title}"`, 'social', 'alert');

    setNotification({
      message: `SIMULATED FAILURE EVENT: Consequence of "${targetTask.stake.name}" activated! Check the Shame Preview.`,
      type: 'alert',
    });
  };

  return (
    <div className="min-h-screen bg-cyber-dark cyber-grid scanline text-gray-100 flex flex-col">
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <Navbar
        score={focusProgress}
        lockdownActive={lockdownActive}
        onToggleLockdown={handleToggleLockdown}
        activeWindowName={activeWindowName}
      />

      {/* 2. LIVE SYSTEM COMPLIANCE NOTIFICATIONS */}
      {notification && (
        <div className="mx-6 mt-4 p-4 rounded-xl border flex items-center justify-between text-xs font-mono animate-fadeIn relative overflow-hidden z-20">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-cyber-purple" />
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-cyber-purple animate-ping" />
            <span className="text-gray-300">{notification.message}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-gray-500 hover:text-white transition-colors">
            ✕
          </button>
        </div>
      )}

      {/* 3. MAIN COCKPIT APPLICATION FRAME */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 p-6 overflow-hidden">
        {/* SIDEBAR: PLANNING & HEALTH INDICATORS */}
        <Sidebar
          focusWindows={focusWindows}
          onAddFocusWindow={handleAddFocusWindow}
          onSelectFocusWindow={handleSelectFocusWindow}
          activeWindowId={activeWindowId}
          focusProgress={focusProgress}
          completedCount={completedCount}
          failedCount={failedCount}
          totalStakesValue={`$${totalStakesSum}`}
        />

        {/* WORKSPACE OPERATIONS DASHBOARD */}
        <div className="flex-1 flex flex-col gap-6">
          {/* NAVIGATION TAB MODULES */}
          <div className="flex flex-wrap items-center gap-2 bg-cyber-slate border border-cyber-border rounded-xl p-1.5">
            <button
              onClick={() => setActiveTab('dashboard')}
              id="tab-dashboard"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-cyber-purple text-white shadow-lg neon-glow-purple'
                  : 'text-gray-400 hover:text-white hover:bg-cyber-dark/40'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Aligned Dashboard
            </button>

            <button
              onClick={() => setActiveTab('stakes')}
              id="tab-stakes"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase transition-all ${
                activeTab === 'stakes'
                  ? 'bg-cyber-purple text-white shadow-lg neon-glow-purple'
                  : 'text-gray-400 hover:text-white hover:bg-cyber-dark/40'
              }`}
            >
              <Coins className="w-3.5 h-3.5" /> High Stakes Escrow ({tasks.filter((t) => t.stake !== null).length})
            </button>

            <button
              onClick={() => setActiveTab('chaos')}
              id="tab-chaos"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase transition-all ${
                activeTab === 'chaos'
                  ? 'bg-cyber-purple text-white shadow-lg neon-glow-purple'
                  : 'text-gray-400 hover:text-white hover:bg-cyber-dark/40'
              }`}
            >
              <Hourglass className="w-3.5 h-3.5" /> Chaos Simulator
            </button>

            <button
              onClick={() => setActiveTab('companion')}
              id="tab-companion"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase transition-all ${
                activeTab === 'companion'
                  ? 'bg-cyber-purple text-white shadow-lg neon-glow-purple'
                  : 'text-gray-400 hover:text-white hover:bg-cyber-dark/40'
              }`}
            >
              <Bot className="w-3.5 h-3.5" /> Companion Hub
            </button>
          </div>

          {/* DYNAMIC TAB COMPONENT CONTROLLER */}
          <div className="flex-1 flex flex-col gap-6">
            {activeTab === 'dashboard' && (
              <ProactiveDashboard
                tasks={tasks}
                focusWindows={focusWindows}
                activeWindowId={activeWindowId}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
                onToggleMicroStep={handleToggleMicroStep}
                onToggleTaskComplete={handleToggleTaskComplete}
                onAssignStake={handleAssignStake}
              />
            )}

            {activeTab === 'stakes' && (
              <StakeManager
                tasks={tasks}
                onTriggerMockFailure={handleTriggerMockFailure}
                onDeactivateStake={handleDeactivateStake}
              />
            )}

            {activeTab === 'chaos' && <ChaosSimulator />}

            {activeTab === 'companion' && (
              <LiveStatus logs={aiLogs} onAddLog={handleAddLog} onClearLogs={handleClearLogs} />
            )}
          </div>

          {/* SYSTEM METRICS STATUSBAR ACCENT */}
          <div className="hidden md:flex items-center justify-between bg-cyber-slate/35 border border-cyber-border rounded-xl px-4 py-2.5 font-mono text-[10px] text-gray-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" /> LINK STATE: SYNDICATE SECURE
              </span>
              <span>•</span>
              <span>WORKSPACE ACTIVE BLOCKS: {focusWindows.length}</span>
              <span>•</span>
              <span>ESCR_COUNT: {tasks.filter((t) => t.stake !== null).length} active</span>
            </div>
            <div className="flex items-center gap-2">
              <span>LATENCY: 14ms</span>
              <span>•</span>
              <span>VERSION: 3.4.9-Stable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
