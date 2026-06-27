import React, { useState } from 'react';
import { TimelineEvent } from '../types';
import { TIMELINE_DATA } from '../data';
import { Sparkles, AlertTriangle, ArrowRight, Hourglass, ShieldAlert, BadgeAlert } from 'lucide-react';

interface ChaosSimulatorProps {
  timelineEvents?: TimelineEvent[];
}

export default function ChaosSimulator({ timelineEvents = TIMELINE_DATA }: ChaosSimulatorProps) {
  const [procrastinationHours, setProcrastinationHours] = useState<number>(0);

  // Dynamic status text based on procrastination metric
  const getProcrastinationMetricText = (hours: number) => {
    if (hours === 0) return { text: 'Optimal Sync. Minimal Friction.', color: 'text-cyber-green' };
    if (hours === 1) return { text: 'Minor Slippage. Focus block sensitive.', color: 'text-yellow-400' };
    if (hours === 2) return { text: 'Siren State. Escrow penalty warning pre-staged.', color: 'text-cyber-pink animate-pulse' };
    return { text: 'CRITICAL CHAIN DETONATION: Financial debit finalized.', color: 'text-red-500 font-bold' };
  };

  const currentEvent = timelineEvents[procrastinationHours] || timelineEvents[0];
  const metric = getProcrastinationMetricText(procrastinationHours);

  return (
    <div className="cyber-panel p-5 flex flex-col gap-5">
      {/* HEADER SECTION */}
      <div className="border-b border-cyber-border/40 pb-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
            <Hourglass className="w-4 h-4 text-cyber-purple" /> The Time-Travel Chaos Simulator
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Explore parallel future timelines based on immediate vs delayed action vectors.</p>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 font-mono text-[10px] bg-cyber-dark px-3 py-1.5 rounded-lg border border-cyber-border">
          <span className="text-gray-500 uppercase">TIMELINE INDEX:</span>
          <span className={metric.color}>{metric.text}</span>
        </div>
      </div>

      {/* PROCRASTINATION CONTROLLER SLIDER */}
      <div className="bg-cyber-dark/40 border border-cyber-border/40 p-4 rounded-xl flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-gray-400 font-semibold uppercase">Simulate Procrastination Index</span>
          <span className={`text-sm font-bold ${procrastinationHours >= 2 ? 'text-cyber-pink' : 'text-cyber-green'}`}>
            {procrastinationHours} {procrastinationHours === 1 ? 'Hour' : 'Hours'} Delayed
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="3"
          step="1"
          value={procrastinationHours}
          onChange={(e) => setProcrastinationHours(parseInt(e.target.value))}
          className="w-full accent-cyber-purple bg-cyber-slate h-2 rounded-lg cursor-pointer focus:outline-none"
        />

        <div className="grid grid-cols-4 text-[10px] font-mono text-gray-500 text-center px-1">
          <span>Start Now (T+0)</span>
          <span>T+1 Hour</span>
          <span>T+2 Hours</span>
          <span>Shame Threshold</span>
        </div>
      </div>

      {/* SPLIT-SCREEN CHRONOS VIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1">
        {/* TIMELINE A: PRODUCTIVE PATHWAY */}
        <div className="border border-cyber-green/20 bg-cyber-green/[0.02] hover:bg-cyber-green/[0.03] rounded-xl p-4 flex flex-col justify-between gap-4 transition-all relative overflow-hidden group">
          {/* Glowing element */}
          <div className="absolute -top-12 -left-12 w-24 h-24 bg-cyber-green/10 rounded-full blur-2xl group-hover:bg-cyber-green/20 transition-all duration-500" />
          
          <div className="flex items-center justify-between border-b border-cyber-green/10 pb-2 relative z-10">
            <span className="text-[10px] font-mono text-cyber-green bg-cyber-green/10 px-2.5 py-0.5 rounded border border-cyber-green/20 font-bold uppercase tracking-widest">
              TIMELINE A: PROTOCOL CLEAR
            </span>
            <span className="text-[10px] font-mono text-gray-400">STATUS: SATISFACTION</span>
          </div>

          <div className="flex flex-col gap-2 relative z-10">
            <span className="text-[10px] font-mono text-cyber-green font-semibold uppercase">{currentEvent.timelineA.badge}</span>
            <h4 className="font-display font-bold text-sm text-white">{currentEvent.timelineA.title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed">{currentEvent.timelineA.description}</p>
          </div>

          <div className="border-t border-cyber-green/10 pt-3 flex items-center justify-between text-[10px] font-mono text-gray-400 relative z-10">
            <span>Dopamine levels: STABLE</span>
            <span className="text-cyber-green">Friction: 0%</span>
          </div>
        </div>

        {/* TIMELINE B: CHAOTIC PATHWAY */}
        <div className={`border border-cyber-pink/20 bg-cyber-pink/[0.02] hover:bg-cyber-pink/[0.03] rounded-xl p-4 flex flex-col justify-between gap-4 transition-all relative overflow-hidden group ${
          procrastinationHours >= 2 ? 'animate-shake' : ''
        }`}>
          {/* Glowing elements */}
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-cyber-pink/10 rounded-full blur-2xl group-hover:bg-cyber-pink/20 transition-all duration-500" />

          <div className="flex items-center justify-between border-b border-cyber-pink/10 pb-2 relative z-10">
            <span className="text-[10px] font-mono text-cyber-pink bg-cyber-pink/10 px-2.5 py-0.5 rounded border border-cyber-pink/20 font-bold uppercase tracking-widest">
              TIMELINE B: CHAOS VECTORS
            </span>
            <span className="text-[10px] font-mono text-cyber-pink animate-pulse">STATUS: CRITICAL</span>
          </div>

          <div className="flex flex-col gap-2 relative z-10">
            <span className="text-[10px] font-mono text-cyber-pink font-semibold uppercase">{currentEvent.timelineB.badge}</span>
            <h4 className="font-display font-bold text-sm text-white">{currentEvent.timelineB.title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed">{currentEvent.timelineB.description}</p>
          </div>

          <div className="border-t border-cyber-pink/10 pt-3 flex items-center justify-between text-[10px] font-mono text-gray-400 relative z-10">
            <span className="text-cyber-pink">Dopamine levels: CRASHING</span>
            <span className="text-cyber-pink">Linked penalties: ACTIVE</span>
          </div>
        </div>
      </div>

      {/* TIME-TRAVEL ROADMAP GRID */}
      <div className="bg-cyber-dark/30 border border-cyber-border rounded-xl p-4 flex flex-col gap-3 font-mono text-[10px]">
        <div className="text-gray-400 font-semibold uppercase">Parallel Timeline Step-Through</div>
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-4">
          {timelineEvents.map((evt, idx) => (
            <div
              key={evt.hourOffset}
              onClick={() => setProcrastinationHours(idx)}
              className={`flex-1 p-2.5 rounded border cursor-pointer transition-all flex flex-col justify-between gap-1.5 ${
                procrastinationHours === idx
                  ? 'bg-cyber-purple/10 border-cyber-purple text-white'
                  : 'bg-cyber-dark/40 border-cyber-border text-gray-500 hover:text-gray-400'
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span>STAGE {idx + 1}</span>
                <span>T+{evt.hourOffset}H</span>
              </div>
              <p className="text-[9px] line-clamp-1">{evt.timelineA.title}</p>
              <p className="text-[9px] line-clamp-1 text-cyber-pink">{evt.timelineB.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
