import type { AppState } from './types';

export function generateId(): string {
  return crypto.randomUUID();
}

export const SEED: AppState = {
  roundOpen: true,
  teams: [  
    { id: 't1',  name: 'ByteForge',      projectTitle: 'AI-powered code review assistant',    track: 'AI',           memberCount: 3 },
    { id: 't2',  name: 'GreenPulse',     projectTitle: 'Carbon footprint tracker for SMEs',   track: 'Social Impact',memberCount: 4 },
    { id: 't3',  name: 'WebWeave',       projectTitle: 'No-code website builder for NGOs',    track: 'Web',          memberCount: 2 },
    { id: 't4',  name: 'MindBridge',     projectTitle: 'Mental health chatbot for students',  track: 'AI',           memberCount: 3 },
    { id: 't5',  name: 'CivicLens',      projectTitle: 'Civic issue reporting & tracking app',track: 'Social Impact',memberCount: 5 },
    { id: 't6',  name: 'PixelCraft',     projectTitle: 'Browser-based collaborative design',  track: 'Web',          memberCount: 3 },
    { id: 't7',  name: 'NutriBot',       projectTitle: 'AI diet planner for rural clinics',   track: 'AI',           memberCount: 2 },
    { id: 't8',  name: 'EduPath',        projectTitle: 'Adaptive learning for underserved',   track: 'Social Impact',memberCount: 4 },
    { id: 't9',  name: 'DataFlow',       projectTitle: 'Real-time web scraping dashboard',    track: 'Web',          memberCount: 3 },
    { id: 't10', name: 'SafeRoute',      projectTitle: 'Women\'s safety navigation app',      track: 'Social Impact',memberCount: 3 },
    { id: 't11', name: 'VisionQuery',    projectTitle: 'Natural language search over images', track: 'AI',           memberCount: 4 },
    { id: 't12', name: 'CollabBoard',    projectTitle: 'Real-time whiteboard for remote teams',track: 'Web',         memberCount: 2 },
  ],
  scores: [
    // t1 — ByteForge: scored by all 3 judges
    { id: 's1',  teamId: 't1', judgeId: 'j1', innovation: 9, technicalDepth: 8, impact: 7, presentation: 8, comment: 'Impressive depth in static analysis.', submittedAt: '2024-03-15T10:00:00Z' },
    { id: 's2',  teamId: 't1', judgeId: 'j2', innovation: 8, technicalDepth: 9, impact: 8, presentation: 7, comment: 'Strong technical foundation.', submittedAt: '2024-03-15T10:05:00Z' },
    { id: 's3',  teamId: 't1', judgeId: 'j3', innovation: 7, technicalDepth: 9, impact: 7, presentation: 9, comment: 'Great demo, solid engineering.', submittedAt: '2024-03-15T10:10:00Z' },
    // t2 — GreenPulse: scored by 2 judges
    { id: 's4',  teamId: 't2', judgeId: 'j1', innovation: 7, technicalDepth: 6, impact: 9, presentation: 8, comment: 'Real-world impact potential is high.', submittedAt: '2024-03-15T10:15:00Z' },
    { id: 's5',  teamId: 't2', judgeId: 'j2', innovation: 8, technicalDepth: 7, impact: 10,presentation: 7, comment: 'Excellent impact story.', submittedAt: '2024-03-15T10:20:00Z' },
    // t3 — WebWeave: scored by all 3
    { id: 's6',  teamId: 't3', judgeId: 'j1', innovation: 6, technicalDepth: 7, impact: 8, presentation: 9, comment: 'Clean UX, good for the target audience.', submittedAt: '2024-03-15T10:25:00Z' },
    { id: 's7',  teamId: 't3', judgeId: 'j2', innovation: 7, technicalDepth: 6, impact: 7, presentation: 8, comment: 'Solid MVP.', submittedAt: '2024-03-15T10:30:00Z' },
    { id: 's8',  teamId: 't3', judgeId: 'j3', innovation: 5, technicalDepth: 6, impact: 7, presentation: 8, comment: 'Needed more differentiation.', submittedAt: '2024-03-15T10:35:00Z' },
    // t4 — MindBridge: 1 judge
    { id: 's9',  teamId: 't4', judgeId: 'j3', innovation: 8, technicalDepth: 7, impact: 9, presentation: 8, comment: 'Sensitive topic handled well.', submittedAt: '2024-03-15T10:40:00Z' },
    // t5 — CivicLens: 2 judges
    { id: 's10', teamId: 't5', judgeId: 'j1', innovation: 7, technicalDepth: 7, impact: 9, presentation: 7, comment: 'Tackles a real governance gap.', submittedAt: '2024-03-15T10:45:00Z' },
    { id: 's11', teamId: 't5', judgeId: 'j2', innovation: 8, technicalDepth: 8, impact: 8, presentation: 7, comment: 'Good feature set.', submittedAt: '2024-03-15T10:50:00Z' },
    // t6 — PixelCraft: 1 judge
    { id: 's12', teamId: 't6', judgeId: 'j1', innovation: 9, technicalDepth: 8, impact: 6, presentation: 9, comment: 'Technically very impressive for 24h.', submittedAt: '2024-03-15T10:55:00Z' },
  ],
};
