export interface MicroStep {
  id: string;
  text: string;
  completed: boolean;
  estimatedMinutes: number;
}

export interface Stake {
  id: string;
  type: 'financial' | 'social' | 'digital' | 'custom';
  name: string;
  description: string;
  penaltyValue?: string; // e.g. "$15.00", "Post to Slack", "Block App Store"
  isActivated: boolean;
  isCustom?: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'low' | 'medium' | 'high';
  completed: boolean;
  microSteps: MicroStep[];
  stake: Stake | null;
  focusWindowId: string;
  createdAt: string;
}

export interface FocusWindow {
  id: string;
  title: string;
  startTime: string; // e.g. "17:00"
  endTime: string;   // e.g. "20:00"
  isActive: boolean;
}

export interface AILog {
  id: string;
  timestamp: string; // e.g. "17:04:12"
  type: 'system' | 'guard' | 'compile' | 'social';
  message: string;
  status: 'idle' | 'running' | 'success' | 'alert';
}

export interface TimelineEvent {
  hourOffset: number;
  timelineA: {
    title: string;
    description: string;
    badge: string;
    mood: 'triumphant' | 'productive' | 'satisfied';
  };
  timelineB: {
    title: string;
    description: string;
    badge: string;
    mood: 'panic' | 'shame' | 'chaos';
  };
}
