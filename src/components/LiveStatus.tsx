import React, { useState, useEffect, useRef } from 'react';
import { AILog } from '../types';
import { Bot, Terminal, ShieldAlert, Cpu, Layers, ExternalLink, Play, Trash, Send } from 'lucide-react';

interface LiveStatusProps {
  logs: AILog[];
  onAddLog: (message: string, type: 'system' | 'guard' | 'compile' | 'social', status: 'idle' | 'running' | 'success' | 'alert') => void;
  onClearLogs: () => void;
}

export const AGENT_AVATAR_STATES = {
  idle: { text: 'MONITORING', color: 'text-cyber-green', bg: 'bg-cyber-green/10', border: 'border-cyber-green/30' },
  working: { text: 'PROCESSING', color: 'text-cyber-purple', bg: 'bg-cyber-purple/10', border: 'border-cyber-purple/30' },
  alert: { text: 'THREAT ALERT', color: 'text-cyber-pink', bg: 'bg-cyber-pink/10', border: 'border-cyber-pink/30' },
};

export default function LiveStatus({ logs, onAddLog, onClearLogs }: LiveStatusProps) {
  const [agentState, setAgentState] = useState<'idle' | 'working' | 'alert'>('idle');
  const [interactiveInput, setInteractiveInput] = useState('');
  const [compilationProgress, setCompilationProgress] = useState(42);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Simulate passive agent background work
  useEffect(() => {
    const interval = setInterval(() => {
      setCompilationProgress((prev) => {
        if (prev >= 100) {
          onAddLog('Background Compiler: Completed package optimization build.', 'compile', 'success');
          return 0;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [onAddLog]);

  const handleAgentTrigger = (action: string) => {
    setAgentState('working');
    setTimeout(() => {
      if (action === 'shield') {
        onAddLog('Shield Guard: Digital Perimeter lockdown enforced. Social applications locked.', 'guard', 'success');
      } else if (action === 'blueprint') {
        onAddLog('Blueprint Engine: Successfully analyzed layout files. Found 2 schema optimizations.', 'compile', 'success');
      } else if (action === 'audit') {
        onAddLog('Compliance System: Ran background audit. All active stakes verified on-chain.', 'system', 'success');
      }
      setAgentState('idle');
    }, 1500);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interactiveInput.trim()) return;

    onAddLog(`User command received: "${interactiveInput}"`, 'system', 'running');
    const command = interactiveInput.toLowerCase();
    const currentInput = interactiveInput;
    setInteractiveInput('');

    setTimeout(() => {
      if (command.includes('shield') || command.includes('guard')) {
        onAddLog('AI Agent response: Commencing full workspace quarantine. Distraction blocker initiated.', 'guard', 'success');
        setAgentState('working');
      } else if (command.includes('help') || command.includes('status')) {
        onAddLog('AI Agent response: Active guard protocols online. Focus window tracking valid.', 'system', 'success');
      } else if (command.includes('clear')) {
        onClearLogs();
        onAddLog('AI Terminal reset complete.', 'system', 'success');
      } else {
        onAddLog(`AI Agent response: Processing "${currentInput}". Tasks loaded in workspace cache.`, 'compile', 'success');
      }
      setTimeout(() => setAgentState('idle'), 1000);
    }, 800);
  };

  const getLogStyle = (log: AILog) => {
    switch (log.type) {
      case 'guard':
        return { text: 'text-cyber-green', label: 'GUARD' };
      case 'compile':
        return { text: 'text-cyber-purple', label: 'COMPILER' };
      case 'social':
        return { text: 'text-cyber-pink', label: 'SOCIAL' };
      default:
        return { text: 'text-blue-400', label: 'SYSTEM' };
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 1. COMPANION RADAR */}
      <div className="cyber-panel p-5 flex flex-col items-center justify-between gap-4 text-center">
        <div className="w-full border-b border-cyber-border/40 pb-2.5 flex items-center justify-between">
          <span className="font-display font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
            <Bot className="w-4 h-4 text-cyber-purple" /> Agent Companion Core
          </span>
          <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded ${AGENT_AVATAR_STATES[agentState].bg} ${AGENT_AVATAR_STATES[agentState].color} border ${AGENT_AVATAR_STATES[agentState].border}`}>
            {AGENT_AVATAR_STATES[agentState].text}
          </span>
        </div>

        {/* Pulsing visual AI Core */}
        <div className="relative flex items-center justify-center w-28 h-28 my-3">
          <div className="absolute inset-0 rounded-full bg-cyber-purple/10 border border-cyber-purple/20 animate-ping" />
          <div className="absolute w-24 h-24 rounded-full bg-cyber-purple/5 border border-cyber-purple/30 animate-pulse flex items-center justify-center">
            <div className="absolute w-16 h-16 rounded-full bg-cyber-purple/10 border-2 border-dashed border-cyber-purple/50 animate-spin" />
            <Cpu className="w-8 h-8 text-cyber-purple" />
          </div>

          {/* Dynamic state satellite monitors */}
          <div className="absolute -top-1 left-2 bg-cyber-slate border border-cyber-border rounded px-1.5 py-0.5 text-[8px] font-mono text-gray-400">
            SEC_PING: 8ms
          </div>
          <div className="absolute -bottom-1 right-2 bg-cyber-slate border border-cyber-border rounded px-1.5 py-0.5 text-[8px] font-mono text-gray-400">
            COMP_RATE: 94%
          </div>
        </div>

        {/* Action button deck */}
        <div className="w-full flex flex-col gap-2">
          <div className="text-[10px] font-mono text-gray-400 mb-1">PROACTIVE COMPANION COMMAND DECK</div>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleAgentTrigger('shield')}
              className="bg-cyber-dark/80 hover:bg-cyber-green/10 border border-cyber-border hover:border-cyber-green/40 text-gray-400 hover:text-cyber-green text-[9px] font-mono py-1.5 px-1 rounded transition-all flex flex-col items-center gap-1"
            >
              <Cpu className="w-3.5 h-3.5" /> Shield perimeter
            </button>
            <button
              onClick={() => handleAgentTrigger('blueprint')}
              className="bg-cyber-dark/80 hover:bg-cyber-purple/10 border border-cyber-border hover:border-cyber-purple/40 text-gray-400 hover:text-cyber-purple text-[9px] font-mono py-1.5 px-1 rounded transition-all flex flex-col items-center gap-1"
            >
              <Layers className="w-3.5 h-3.5" /> Analyze schemas
            </button>
            <button
              onClick={() => handleAgentTrigger('audit')}
              className="bg-cyber-dark/80 hover:bg-cyber-pink/10 border border-cyber-border hover:border-cyber-pink/40 text-gray-400 hover:text-cyber-pink text-[9px] font-mono py-1.5 px-1 rounded transition-all flex flex-col items-center gap-1"
            >
              <Terminal className="w-3.5 h-3.5" /> On-chain audit
            </button>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME SECURITY TERMINAL */}
      <div className="cyber-panel p-5 lg:col-span-2 flex flex-col justify-between gap-4">
        <div className="border-b border-cyber-border/40 pb-2.5 flex items-center justify-between">
          <span className="font-display font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-cyber-green" /> Companion Activity Feed
          </span>
          <button
            onClick={onClearLogs}
            className="text-[9px] font-mono text-gray-500 hover:text-cyber-pink transition-all"
            title="Wipe Terminal Logs"
          >
            RESET REEL
          </button>
        </div>

        {/* CLI display container */}
        <div className="flex-1 min-h-[140px] max-h-[180px] overflow-y-auto bg-cyber-dark border border-cyber-border/70 rounded-lg p-3.5 font-mono text-[11px] leading-normal flex flex-col gap-1.5">
          {logs.map((log) => {
            const style = getLogStyle(log);
            return (
              <div key={log.id} className="flex items-start gap-2 select-none">
                <span className="text-gray-600">[{log.timestamp}]</span>
                <span className={`font-bold ${style.text}`}>[{style.label}]</span>
                <span className="text-gray-300 break-words flex-1">{log.message}</span>
                {log.status === 'alert' && (
                  <span className="text-cyber-pink animate-pulse font-bold">[WARN]</span>
                )}
                {log.status === 'running' && (
                  <span className="text-cyber-purple animate-spin">⟳</span>
                )}
              </div>
            );
          })}
          <div ref={terminalEndRef} />
        </div>

        {/* Action input bar */}
        <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2">
          <div className="text-xs font-mono text-cyber-green font-bold select-none">&gt;</div>
          <input
            type="text"
            placeholder="Issue manual agent task... (e.g. shield, help, clear)"
            value={interactiveInput}
            onChange={(e) => setInteractiveInput(e.target.value)}
            className="flex-1 bg-cyber-dark border border-cyber-border/80 rounded-lg px-3 py-1.5 text-xs text-white font-mono placeholder-gray-600 focus:outline-none focus:border-cyber-purple"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 text-cyber-purple hover:bg-cyber-purple hover:text-white transition-all"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
