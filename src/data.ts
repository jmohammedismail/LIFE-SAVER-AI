import { Task, FocusWindow, AILog, TimelineEvent } from './types';

export const INITIAL_FOCUS_WINDOWS: FocusWindow[] = [
  { id: 'fw-1', title: 'Deep Work Block A', startTime: '09:00', endTime: '12:00', isActive: false },
  { id: 'fw-2', title: 'Syndicate Sync & Build', startTime: '14:00', endTime: '16:30', isActive: false },
  { id: 'fw-3', title: 'Digital Perimeter Lockdown', startTime: '17:00', endTime: '20:00', isActive: true },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Deploy Production API Endpoints',
    description: 'Establish the core database schemas, implement token validation middleware, and load balancing policies.',
    category: 'Backend Architecture',
    difficulty: 'high',
    completed: false,
    focusWindowId: 'fw-3',
    createdAt: new Date().toISOString(),
    stake: {
      id: 'stake-1',
      type: 'financial',
      name: 'Stripe Escrow Slush Fund',
      description: 'Transfer $15 to a random charity of opposing political views.',
      penaltyValue: '$15.00 Escrow Locked',
      isActivated: true,
    },
    microSteps: [
      { id: 'step-1-1', text: 'Generate database migration blueprints', completed: true, estimatedMinutes: 15 },
      { id: 'step-1-2', text: 'Set up Express server routes & error handling', completed: false, estimatedMinutes: 30 },
      { id: 'step-1-3', text: 'Verify JWT and rate-limiting limits', completed: false, estimatedMinutes: 20 },
      { id: 'step-1-4', text: 'Configure CORS and secure HTTP headers', completed: false, estimatedMinutes: 15 },
    ],
  },
  {
    id: 'task-2',
    title: 'Polish UI Typography & Dashboard Animation',
    description: 'Import Space Grotesk display faces and implement staggered entrances for active dashboard modules.',
    category: 'Frontend Design',
    difficulty: 'medium',
    completed: true,
    focusWindowId: 'fw-2',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    stake: {
      id: 'stake-2',
      type: 'social',
      name: 'Slack Public Public Shame Bot',
      description: 'Publish a humorous "I failed my team" apology post to #general.',
      penaltyValue: 'Slack Shame Trigger Configured',
      isActivated: true,
    },
    microSteps: [
      { id: 'step-2-1', text: 'Integrate Google Fonts stylesheet', completed: true, estimatedMinutes: 10 },
      { id: 'step-2-2', text: 'Apply Inter & JetBrains Mono classes to body', completed: true, estimatedMinutes: 10 },
      { id: 'step-2-3', text: 'Build spring-physics layout transition wrappers', completed: true, estimatedMinutes: 25 },
    ],
  },
  {
    id: 'task-3',
    title: 'Draft Pitch Pitchdeck & Strategy Document',
    description: 'Outline the competitive landscape, market validation size, and primary monetization funnels.',
    category: 'Business Growth',
    difficulty: 'low',
    completed: false,
    focusWindowId: 'fw-1',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    stake: null,
    microSteps: [
      { id: 'step-3-1', text: 'Summarize industry trends & TAM calculations', completed: false, estimatedMinutes: 20 },
      { id: 'step-3-2', text: 'Define 3 primary visual branding slides', completed: false, estimatedMinutes: 15 },
    ],
  },
];

export const INITIAL_AI_LOGS: AILog[] = [
  { id: 'log-1', timestamp: '17:00:03', type: 'system', message: 'The AI Syndicate Agent booted: initialized core system monitoring.', status: 'success' },
  { id: 'log-2', timestamp: '17:00:15', type: 'guard', message: 'Digital Perimeter Lockdown active. Commenced scanning background tab metrics.', status: 'running' },
  { id: 'log-3', timestamp: '17:01:42', type: 'social', message: 'Slack Shame webhook configured successfully. Ready to trigger at 20:00.', status: 'success' },
  { id: 'log-4', timestamp: '17:04:10', type: 'guard', message: 'Warning detected: YouTube tab detected in secondary browser frame. Sending warning prompt.', status: 'alert' },
  { id: 'log-5', timestamp: '17:05:01', type: 'compile', message: 'Background compiler: Indexing local developer blueprint drafts.', status: 'running' },
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    hourOffset: 0,
    timelineA: {
      title: 'Initiate Immediate Dev Sprint',
      description: 'You break the resistance, click complete on your first micro-step, and activate deep-work flow. AI logs show stable heart rates.',
      badge: 'STABILIZED',
      mood: 'productive',
    },
    timelineB: {
      title: 'The Dangerous "5-Minute Break"',
      description: 'You decide to watch just one short YouTube video or browse social feeds. Your focus window timer ticks away quietly.',
      badge: 'WARNING',
      mood: 'panic',
    },
  },
  {
    hourOffset: 1,
    timelineA: {
      title: 'Database Migrations Live',
      description: 'Schema setup is finished ahead of schedule. Your AI assistant auto-generates API client stubs while you take a brief 5-min walk.',
      badge: 'MOMENTUM',
      mood: 'productive',
    },
    timelineB: {
      title: 'The Rabbit Hole Extends',
      description: 'That single video became an hour-long deep dive. You feel a familiar tightness in your chest. The AI starts compiling warning reports.',
      badge: 'SLIPPAGE',
      mood: 'panic',
    },
  },
  {
    hourOffset: 2,
    timelineA: {
      title: 'Server Endpoints Functional',
      description: 'CORS, token verification, and error-handling pipelines are 100% green. The system records high focus metrics.',
      badge: 'FLOW STATE',
      mood: 'productive',
    },
    timelineB: {
      title: 'Escrow Warning Notification',
      description: 'A pre-payment alert vibrates on your screen. "30 minutes until escrow penalty triggers." Panic begins to override rational thought.',
      badge: 'STAKES ACTIVE',
      mood: 'chaos',
    },
  },
  {
    hourOffset: 3,
    timelineA: {
      title: 'Perimeter Secured & Sprint Cleared',
      description: 'All deliverables are fully committed. The Syndicate unlocks your evening. No guilt, complete freedom, and absolute pride.',
      badge: 'VICTORY ACHIEVED',
      mood: 'triumphant',
    },
    timelineB: {
      title: 'The Syndicate Strikes Back',
      description: 'Focus window ends. Deadline missed. $15.00 automatically debited to the opposition charity. Shame tweet broadcasts to your team Slack.',
      badge: 'SYSTEM PENALIZED',
      mood: 'chaos',
    },
  },
];
