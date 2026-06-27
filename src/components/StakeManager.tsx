import React, { useState } from 'react';
import { Task, Stake } from '../types';
import { ShieldAlert, Send, DollarSign, Users, MonitorOff, AlertOctagon, HelpCircle, Check, Info } from 'lucide-react';

interface StakeManagerProps {
  tasks: Task[];
  onTriggerMockFailure: (taskId: string) => void;
  onDeactivateStake: (taskId: string) => void;
}

export default function StakeManager({ tasks, onTriggerMockFailure, onDeactivateStake }: StakeManagerProps) {
  const [hoveredStakeId, setHoveredStakeId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  // Find tasks that have an active stake
  const tasksWithStakes = tasks.filter(t => t.stake !== null);

  // Default custom shame draft message preview
  const getShameMessagePreview = (task: Task) => {
    return `🚨 FAILED PROTOCOL: I, ${
      'User'
    }, publicly acknowledge that I procrastinated and failed to complete my primary deliverable: "${
      task.title
    }" during my Syndicate focus block. Under our high-stakes contract, the AI Syndicate has automatically debited ${
      task.stake?.penaltyValue || '$15.00'
    } and published this shame broadcast. Cyber-shielding disabled. 💀`;
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* 1. THE STAKE MONITOR */}
      <div className="cyber-panel p-5 xl:col-span-2 flex flex-col gap-4">
        <div className="border-b border-cyber-border/40 pb-3 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-cyber-pink" /> Skin-In-The-Game Escrow Ledger
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Active behavioral constraints locked in physical or digital escrows.</p>
          </div>
          <span className="text-[10px] font-mono text-cyber-pink bg-cyber-pink/10 border border-cyber-pink/20 px-2 py-0.5 rounded font-semibold animate-pulse">
            HIGH-ALERT STATUS
          </span>
        </div>

        {tasksWithStakes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center bg-cyber-dark/40 rounded-lg border border-dashed border-cyber-border">
            <DollarSign className="w-8 h-8 text-gray-600 mb-2" />
            <h4 className="text-xs font-semibold text-gray-300">No Accountability Stakes Configured</h4>
            <p className="text-[11px] text-gray-500 max-w-sm mt-1">
              Add a new task with a connected stake to see accountability contracts populated here. High stakes drive immediate execution!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasksWithStakes.map((task) => {
              const isHovered = hoveredStakeId === task.id;
              return (
                <div
                  key={task.id}
                  className="bg-cyber-dark/60 border border-cyber-border rounded-lg p-4 flex flex-col justify-between gap-3 relative transition-all hover:border-cyber-pink/40"
                  onMouseEnter={() => setHoveredStakeId(task.id)}
                  onMouseLeave={() => setHoveredStakeId(null)}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-mono text-cyber-pink bg-cyber-pink/10 border border-cyber-pink/30 px-1.5 py-0.5 rounded uppercase">
                        {task.stake?.type} STAKE SECURED
                      </span>
                      <span className="text-[10px] font-mono text-white font-bold">{task.stake?.penaltyValue}</span>
                    </div>

                    <h4 className="font-semibold text-xs text-white truncate mt-2">{task.title}</h4>
                    <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                      Consequence: {task.stake?.description}
                    </p>
                  </div>

                  {/* Interactive Stake Simulation Actions */}
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-cyber-border/40 font-mono text-[10px]">
                    <button
                      onClick={() => onDeactivateStake(task.id)}
                      className="flex-1 bg-cyber-dark hover:bg-cyber-purple/20 border border-cyber-border hover:border-cyber-purple/50 text-gray-400 hover:text-cyber-purple py-1.5 rounded transition-all font-semibold"
                    >
                      FORGIVE PROTOCOL
                    </button>
                    <button
                      onClick={() => onTriggerMockFailure(task.id)}
                      className="flex-1 bg-cyber-pink/10 hover:bg-cyber-pink border border-cyber-pink/40 hover:border-cyber-pink text-cyber-pink hover:text-white py-1.5 rounded transition-all font-semibold animate-pulse"
                      title="Trigger consequence simulation immediately to test behavioral friction"
                    >
                      SIMULATE MISS
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="bg-cyber-purple/5 border border-cyber-purple/20 rounded-lg p-3 flex gap-2.5 text-xs text-gray-400 leading-normal">
          <Info className="w-4 h-4 text-cyber-purple flex-shrink-0 mt-0.5" />
          <p>
            <strong>Escrow Mechanics:</strong> If you clear all micro-steps before the focus block timer reaches zero, the escrow is immediately released with no penalty. If you fail, the linked webhooks trigger penalty processing.
          </p>
        </div>
      </div>

      {/* 2. THE WEBHOCK SHAME TRANSMITTER */}
      <div className="cyber-panel p-5 flex flex-col gap-4">
        <div className="border-b border-cyber-border/40 pb-3">
          <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
            <MonitorOff className="w-4 h-4 text-cyber-pink" /> Shame Post Preview
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Automated webhook payload broadcast mockup.</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-[10px] font-mono uppercase text-gray-500">Source Task Selection</label>
          <select
            value={selectedTaskId}
            onChange={(e) => setSelectedTaskId(e.target.value)}
            className="w-full bg-cyber-dark border border-cyber-border rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyber-purple"
          >
            <option value="">Select an active contract...</option>
            {tasksWithStakes.map(t => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
        </div>

        {/* MOCK CLIENT INTERFACE PREVIEW */}
        <div className="bg-cyber-dark border border-cyber-border rounded-lg p-3.5 flex flex-col gap-3 font-sans relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-cyber-border/40 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-pink" />
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Slack Webhook Transmission</span>
            </div>
            <span className="text-[9px] font-mono text-cyber-pink">STAGED</span>
          </div>

          {selectedTaskId && tasks.find(t => t.id === selectedTaskId) ? (
            <div className="flex gap-2.5">
              <div className="w-8 h-8 rounded bg-cyber-purple/20 border border-cyber-purple/40 flex items-center justify-center font-display font-bold text-xs text-cyber-purple">
                SY
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-white">Syndicate Public Bot</span>
                  <span className="bg-cyber-purple/20 text-cyber-purple font-mono text-[8px] px-1 rounded uppercase font-semibold">APP</span>
                  <span className="text-[9px] text-gray-500">17:04 PM</span>
                </div>
                <p className="text-[11px] text-red-300 mt-1 leading-relaxed bg-red-950/20 border border-red-900/30 p-2 rounded">
                  {getShameMessagePreview(tasks.find(t => t.id === selectedTaskId)!)}
                </p>
              </div>
            </div>
          ) : (
            <div className="py-6 text-center text-xs text-gray-500">
              Select an active contract above to preview the automated Slack humiliation broadcast.
            </div>
          )}

          <div className="absolute bottom-2 right-2 flex items-center gap-1 opacity-20">
            <AlertOctagon className="w-12 h-12 text-cyber-pink" />
          </div>
        </div>

        <p className="text-[10px] font-mono text-gray-500 text-center leading-normal">
          Behavioral economic studies show social shame webhook alerts reduce task dropouts by up to 88%.
        </p>
      </div>
    </div>
  );
}
