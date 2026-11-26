import type { AppState, Team, ScoreSheet } from './types';

const STORAGE_KEY = 'judgedesk_v1';

function defaultState(): AppState {
  return { teams: [], scores: [], roundOpen: true };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as AppState;
    // Basic shape guard
    if (!Array.isArray(parsed.teams) || !Array.isArray(parsed.scores)) return defaultState();
    return parsed;
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or private mode — silently ignore
  }
}

export function upsertTeam(state: AppState, team: Team): AppState {
  const exists = state.teams.some(t => t.id === team.id);
  const teams = exists
    ? state.teams.map(t => t.id === team.id ? team : t)
    : [...state.teams, team];
  return { ...state, teams };
}

export function deleteTeam(state: AppState, teamId: string): AppState {
  return {
    ...state,
    teams: state.teams.filter(t => t.id !== teamId),
    scores: state.scores.filter(s => s.teamId !== teamId),
  };
}

export function upsertScore(state: AppState, sheet: ScoreSheet): AppState {
  const exists = state.scores.some(s => s.id === sheet.id);
  const scores = exists
    ? state.scores.map(s => s.id === sheet.id ? sheet : s)
    : [...state.scores, sheet];
  return { ...state, scores };
}

export function setRoundOpen(state: AppState, open: boolean): AppState {
  return { ...state, roundOpen: open };
}
