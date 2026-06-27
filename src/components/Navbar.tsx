import React, { useState, useEffect } from 'react';
import { Shield, Radio, Activity, Flame, Lock, Unlock } from 'lucide-react';

interface NavbarProps {
  score: number;
  lockdownActive: boolean;
  onToggleLockdown: () => void;
  activeWindowName: string;
}

export default function Navbar({ score, lockdownActive, onToggleLockdown, activeWindowName }: NavbarProps) {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-cyber-border bg-cyber-slate/90 backdrop-blur-md px-6 py-4 sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-cyber-purple/20 border border-cyber-purple/50 neon-glow-purple">
          <Shield className="w-5 h-5 text-cyber-purple animate-pulse" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-green rounded-full border border-cyber-dark animate-ping" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-green rounded-full border border-cyber-dark" />
        </div>
        <div>
          <span className="font-display font-bold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-cyber-purple">
            THE AI SYNDICATE
          </span>
          <p className="text-[10px] font-mono tracking-widest text-cyber-green flex items-center gap-1 mt-0.5">
            <Radio className="w-2.5 h-2.5 animate-pulse text-cyber-green" /> AGENTIC WORKSPACE SECURITY ACTIVE
          </p>
        </div>
      </div>

      {/* Real-time Status Center */}
      <div className="flex flex-wrap items-center gap-4 lg:gap-8 text-xs font-mono">
        {/* Metric 1 */}
        <div className="hidden sm:flex items-center gap-2 border-r border-cyber-border pr-4 lg:pr-8">
          <Activity className="w-4 h-4 text-cyber-purple" />
          <div>
            <div className="text-gray-500 uppercase tracking-wider text-[9px]">Perimeter Status</div>
            <div className="text-white font-medium">SHIELDED (100%)</div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="flex items-center gap-2 border-r border-cyber-border pr-4 lg:pr-8">
          <Flame className="w-4 h-4 text-cyber-pink" />
          <div>
            <div className="text-gray-500 uppercase tracking-wider text-[9px]">Syndicate Power</div>
            <div className="text-white font-medium flex items-center gap-1.5">
              {score}% Focus <span className="text-xs text-cyber-purple">⚡</span>
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="hidden md:flex items-center gap-2 border-r border-cyber-border pr-4 lg:pr-8">
          <div className="w-2.5 h-2.5 rounded-full bg-cyber-lime animate-pulse" />
          <div>
            <div className="text-gray-500 uppercase tracking-wider text-[9px]">Focus Block</div>
            <div className="text-cyber-lime font-medium truncate max-w-[120px]">
              {activeWindowName || 'None Scheduled'}
            </div>
          </div>
        </div>

        {/* Clock */}
        <div className="flex items-center gap-2.5 px-3 py-1 bg-cyber-slate border border-cyber-border rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-ping" />
          <span className="text-gray-300 font-medium tracking-widest">{time}</span>
        </div>

        {/* Lockdown Toggle Button */}
        <button
          onClick={onToggleLockdown}
          id="navbar-lockdown-btn"
          className={`flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
            lockdownActive
              ? 'bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/40 neon-glow-pink animate-pulse'
              : 'bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/30 hover:bg-cyber-purple hover:text-white'
          }`}
        >
          {lockdownActive ? (
            <>
              <Lock className="w-3.5 h-3.5 animate-bounce" /> LOCKDOWN ENGAGED
            </>
          ) : (
            <>
              <Unlock className="w-3.5 h-3.5" /> SECURE DEEP WORK
            </>
          )}
        </button>
      </div>
    </header>
  );
}
