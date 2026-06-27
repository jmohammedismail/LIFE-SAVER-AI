import React, { useState } from 'react';
import { Task, FocusWindow, MicroStep, Stake } from '../types';
import { CheckSquare, Square, Trash2, CheckCircle2, Circle, AlertCircle, Plus, Sparkles, Brain, Code } from 'lucide-react';

interface ProactiveDashboardProps {
  tasks: Task[];
  focusWindows: FocusWindow[];
  activeWindowId: string;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onDeleteTask: (id: string) => void;
  onToggleMicroStep: (taskId: string, stepId: string) => void;
  onToggleTaskComplete: (taskId: string) => void;
  onAssignStake: (taskId: string, stake: Stake) => void;
}

export default function ProactiveDashboard({
  tasks,
  focusWindows,
  activeWindowId,
  onAddTask,
  onDeleteTask,
  onToggleMicroStep,
  onToggleTaskComplete,
  onAssignStake,
}: ProactiveDashboardProps) {
  // Add task state
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Frontend Design');
  const [difficulty, setDifficulty] = useState<'low' | 'medium' | 'high'>('medium');
  const [microStepsInput, setMicroStepsInput] = useState(''); // Comma or newline separated
  const [selectedStakeType, setSelectedStakeType] = useState<'financial' | 'social' | 'digital' | 'custom'>('financial');
  const [stakeValue, setStakeValue] = useState('$10 Escrow');
  const [stakeDescription, setStakeDescription] = useState('Debit to oppositional charity if missed');

  const activeWindow = focusWindows.find(w => w.id === activeWindowId);
  const filteredTasks = tasks.filter(t => t.focusWindowId === activeWindowId);

  // Auto-generate helper micro-steps based on AI
  const handleAIStepRecommendation = () => {
    if (!title) return;
    // Simple microstep recommendation mock Engine
    if (category.toLowerCase().includes('frontend') || title.toLowerCase().includes('ui') || title.toLowerCase().includes('design')) {
      setMicroStepsInput("Establish layout grid & margins, Code primary UI structure, Add hover & micro-interactions, Polish theme color contrasts, Verify accessibility & responsive constraints");
    } else if (category.toLowerCase().includes('backend') || title.toLowerCase().includes('api') || title.toLowerCase().includes('database')) {
      setMicroStepsInput("Design database migrations schema, Initialize Express framework routes, Write token verification middleware, Run mock API tests via local post, Handle potential error payloads safely");
    } else {
      setMicroStepsInput(`Outline primary objective draft, Map out 3 main milestones, Review reference templates & style guides, Refine final outputs and proofread deliverables`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Parse microsteps
    const stepsTextArray = microStepsInput
      .split(/[,\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const microSteps: MicroStep[] = stepsTextArray.map((text, idx) => ({
      id: `ms-${Date.now()}-${idx}`,
      text,
      completed: false,
      estimatedMinutes: Math.max(10, Math.floor(Math.random() * 4) * 10),
    }));

    // Build stake
    const stake: Stake = {
      id: `stake-${Date.now()}`,
      type: selectedStakeType,
      name: selectedStakeType === 'financial' ? 'Credit Escrow Lock' : selectedStakeType === 'social' ? 'Social Network Shame Bot' : selectedStakeType === 'digital' ? 'Hardware Blocker App' : 'Custom Syndicate Threat',
      description: stakeDescription || 'Failed compliance action triggered.',
      penaltyValue: stakeValue || 'Locked State',
      isActivated: true,
    };

    onAddTask({
      title,
      description,
      category,
      difficulty,
      completed: false,
      microSteps,
      stake,
      focusWindowId: activeWindowId,
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setMicroStepsInput('');
    setStakeValue('$10 Escrow');
    setStakeDescription('Debit to oppositional charity if missed');
    setShowAddForm(false);
  };

  const getDifficultyBadge = (difficulty: 'low' | 'medium' | 'high') => {
    switch (difficulty) {
      case 'low':
        return 'bg-cyber-green/10 text-cyber-green border-cyber-green/30';
      case 'medium':
        return 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/30';
      case 'high':
        return 'bg-cyber-pink/10 text-cyber-pink border-cyber-pink/30';
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-6">
      {/* HEADER BAR FOR ACTIVE WINDOW */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-cyber-slate/60 border border-cyber-border rounded-xl p-5">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-cyber-purple uppercase block">ACTIVE SHIELD GATEWAY</span>
          <h2 className="font-display font-bold text-lg text-white mt-0.5">
            {activeWindow ? activeWindow.title : 'No Focus Window Selected'}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {activeWindow 
              ? `Authorized focus gate open from ${activeWindow.startTime} to ${activeWindow.endTime}. Total tasks in alignment: ${filteredTasks.length}`
              : 'Please select a focus window from the sidebar to view aligned tasks.'}
          </p>
        </div>

        {activeWindowId && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            id="toggle-add-task-form-btn"
            className="flex items-center justify-center gap-2 px-4 py-2 bg-cyber-purple hover:bg-cyber-purple/80 text-white font-mono text-xs font-semibold rounded-lg transition-all duration-300 neon-glow-purple flex-shrink-0"
          >
            <Plus className="w-4 h-4" /> {showAddForm ? 'HIDE COMPILER' : 'ADD EXECUTION TASK'}
          </button>
        )}
      </div>

      {/* COMPILER / TASK ADDITION INTERACTIVE FORM */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="cyber-panel p-6 flex flex-col gap-4 animate-fadeIn">
          <div className="border-b border-cyber-border/40 pb-3">
            <span className="text-xs font-mono text-cyber-purple uppercase font-semibold">TASK PARSING ENGINE</span>
            <p className="text-[11px] text-gray-500 mt-0.5">Define your high-accountability execution protocol below.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Title & Description */}
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Task Deliverable</label>
                <input
                  type="text"
                  placeholder="e.g. Build API Server Layer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Core Objectives</label>
                <textarea
                  placeholder="Summarize the core execution requirements..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple h-20 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Syndicate Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple"
                  >
                    <option>Frontend Design</option>
                    <option>Backend Architecture</option>
                    <option>Business Growth</option>
                    <option>Research & Development</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Resistance / Difficulty</label>
                  <div className="grid grid-cols-3 gap-1 bg-cyber-dark border border-cyber-border p-1 rounded-lg">
                    {(['low', 'medium', 'high'] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDifficulty(d)}
                        className={`text-[10px] font-mono py-1 rounded capitalize transition-all ${
                          difficulty === d 
                            ? 'bg-cyber-purple text-white font-bold' 
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Micro-steps & Skin-in-the-Game Stakes */}
            <div className="flex flex-col gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-mono uppercase text-gray-400 block">AI Micro-Step Breakdown</label>
                  <button
                    type="button"
                    onClick={handleAIStepRecommendation}
                    className="text-[9px] font-mono text-cyber-purple hover:text-white flex items-center gap-1 transition-all"
                  >
                    <Sparkles className="w-3 h-3 text-cyber-purple animate-pulse" /> RECOMMEND STEPS
                  </button>
                </div>
                <textarea
                  placeholder="Enter micro-steps separated by commas (e.g. Set up routing, Write model tests, Push to staging)"
                  value={microStepsInput}
                  onChange={(e) => setMicroStepsInput(e.target.value)}
                  className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple h-20 resize-none font-sans"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Accountability Stake Type</label>
                  <select
                    value={selectedStakeType}
                    onChange={(e) => {
                      const type = e.target.value as any;
                      setSelectedStakeType(type);
                      if (type === 'financial') {
                        setStakeValue('$10.00 Escrow');
                        setStakeDescription('Transfer funds automatically to opposition party');
                      } else if (type === 'social') {
                        setStakeValue('Slack Shame Webhook');
                        setStakeDescription('Post a hilarious public failure statement to team general');
                      } else if (type === 'digital') {
                        setStakeValue('Lock Instagram & Netflix');
                        setStakeDescription('Restrict access using automated script controls');
                      } else {
                        setStakeValue('Custom Constraint');
                        setStakeDescription('Commit custom self-imposed consequence');
                      }
                    }}
                    className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple"
                  >
                    <option value="financial">Financial Escrow 💸</option>
                    <option value="social">Social Media Post 📣</option>
                    <option value="digital">Digital Intercept App Lock 🔒</option>
                    <option value="custom">Custom Consequence ⚠️</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Consequence Threat Action</label>
                  <input
                    type="text"
                    value={stakeValue}
                    onChange={(e) => setStakeValue(e.target.value)}
                    placeholder="e.g. Lose $20 escrow"
                    className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-gray-400 block mb-1">Penalty Description Details</label>
                <input
                  type="text"
                  value={stakeDescription}
                  onChange={(e) => setStakeDescription(e.target.value)}
                  placeholder="Detail what happens upon timeout..."
                  className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyber-purple"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-cyber-border/40 pt-4">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-cyber-dark border border-cyber-border hover:border-gray-500 rounded-lg text-xs font-mono text-gray-400 transition-all"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-cyber-purple to-cyber-pink hover:opacity-90 text-white font-mono text-xs font-bold rounded-lg transition-all"
            >
              INITIALIZE AGENTIC BLUEPRINT
            </button>
          </div>
        </form>
      )}

      {/* ALIGNED TASK LIST */}
      <div className="flex flex-col gap-4">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-cyber-dark/40 border border-dashed border-cyber-border rounded-xl">
            <Brain className="w-10 h-10 text-gray-600 mb-3 animate-pulse" />
            <h3 className="font-semibold text-sm text-gray-300">No Task Blueprints Loaded</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-md text-center">
              There are no interactive execution tasks configured on this focus window. Click "Add Execution Task" to launch a new microstep roadmap!
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const completedSteps = task.microSteps.filter(s => s.completed).length;
            const totalSteps = task.microSteps.length;
            const percentage = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

            return (
              <div
                key={task.id}
                className={`cyber-panel p-5 flex flex-col gap-4 transition-all duration-300 ${
                  task.completed 
                    ? 'border-cyber-green/40 bg-cyber-slate/30 opacity-75' 
                    : 'border-cyber-border hover:border-cyber-purple'
                }`}
              >
                {/* Upper row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono text-cyber-purple bg-cyber-purple/10 px-2 py-0.5 rounded border border-cyber-purple/20 uppercase">
                        {task.category}
                      </span>
                      <span className={`text-[10px] font-mono border px-2 py-0.5 rounded uppercase ${getDifficultyBadge(task.difficulty)}`}>
                        {task.difficulty} Resistance
                      </span>
                      {task.completed && (
                        <span className="text-[10px] font-mono bg-cyber-green/10 text-cyber-green border border-cyber-green/20 px-2 py-0.5 rounded uppercase font-bold animate-pulse">
                          VERIFIED STABLE
                        </span>
                      )}
                    </div>

                    <h3 className={`font-display font-bold text-base text-white ${task.completed ? 'line-through text-gray-400' : ''}`}>
                      {task.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 leading-normal max-w-2xl">{task.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Mark entire task complete */}
                    <button
                      onClick={() => onToggleTaskComplete(task.id)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        task.completed
                          ? 'bg-cyber-green/20 border-cyber-green text-cyber-green'
                          : 'bg-cyber-dark border-cyber-border text-gray-400 hover:text-white hover:border-cyber-purple'
                      }`}
                      title={task.completed ? 'Reopen task' : 'Mark Task Done'}
                    >
                      {task.completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1.5 rounded-lg bg-cyber-dark border border-cyber-border text-gray-500 hover:text-cyber-pink hover:border-cyber-pink/40 transition-all"
                      title="Decommission Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Micro Steps Checklist Section */}
                {totalSteps > 0 && (
                  <div className="bg-cyber-dark/40 border border-cyber-border/40 rounded-lg p-3.5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold">
                        Micro-Step Milestones ({completedSteps}/{totalSteps})
                      </span>
                      <span className="text-[10px] font-mono text-cyber-green">{percentage}% Clear</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-cyber-dark h-1.5 rounded-full overflow-hidden border border-cyber-border">
                      <div
                        className="bg-gradient-to-r from-cyber-purple to-cyber-green h-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    {/* Microsteps List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
                      {task.microSteps.map((step) => (
                        <div
                          key={step.id}
                          onClick={() => onToggleMicroStep(task.id, step.id)}
                          className={`flex items-center gap-2.5 p-2 rounded border cursor-pointer transition-all ${
                            step.completed
                              ? 'bg-cyber-green/5 border-cyber-green/20 text-gray-400'
                              : 'bg-cyber-dark border-cyber-border/60 text-gray-200 hover:border-gray-500'
                          }`}
                        >
                          <button className="flex-shrink-0 text-gray-500">
                            {step.completed ? (
                              <CheckSquare className="w-4 h-4 text-cyber-green" />
                            ) : (
                              <Square className="w-4 h-4 text-gray-600 hover:text-cyber-purple" />
                            )}
                          </button>
                          <span className={`text-xs select-none truncate ${step.completed ? 'line-through text-gray-500' : ''}`}>
                            {step.text}
                          </span>
                          <span className="text-[9px] font-mono text-gray-500 ml-auto flex-shrink-0">{step.estimatedMinutes}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Connected Accountability Stake Badge */}
                {task.stake && (
                  <div className="border-t border-cyber-border/40 pt-3 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyber-pink animate-pulse" />
                      <span className="text-gray-400">Accountability Security:</span>
                      <span className="text-cyber-pink font-semibold uppercase">{task.stake.name}</span>
                    </div>
                    <span className="bg-cyber-pink/10 border border-cyber-pink/30 text-cyber-pink px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">
                      {task.stake.penaltyValue}
                    </span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
