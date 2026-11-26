import { useState, useMemo } from 'react';
import type { AppState, ScoreSheet } from '../lib/types';
import { TRACKS } from '../lib/types';
import { upsertScore, saveState } from '../lib/store';
import { Card, Select, EmptyState } from '../components/ui';
import { ScoreForm } from '../components/ScoreForm';
import { TrackBadge } from '../components/ui';

const JUDGE_ID = 'j1'; // Demo: fixed judge identity

interface ScoringPageProps {
  state: AppState;
  setState: (s: AppState) => void;
}

export function ScoringPage({ state, setState }: ScoringPageProps) {
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');
  const [trackFilter, setTrackFilter]       = useState('All');

  const teams = useMemo(() =>
    state.teams.filter(t => trackFilter === 'All' || t.track === trackFilter),
    [state.teams, trackFilter]
  );

  const selectedTeam = state.teams.find(t => t.id === selectedTeamId);

  const existing: ScoreSheet | undefined = selectedTeamId
    ? state.scores.find(s => s.teamId === selectedTeamId && s.judgeId === JUDGE_ID)
    : undefined;

  function handleSave(sheet: ScoreSheet) {
    const next = upsertScore(state, sheet);
    saveState(next);
    setState(next);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text)]">Scoring</h1>
        <span className="text-xs text-[var(--text-muted)]">Scoring as: <strong>Judge 1 (Demo)</strong></span>
      </div>

      {/* Team selector */}
      <Card className="p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label htmlFor="team-select" className="block text-sm font-medium text-[var(--text)] mb-1">Select team</label>
          <select
            id="team-select"
            value={selectedTeamId}
            onChange={e => setSelectedTeamId(e.target.value)}
            className="w-full h-11 px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          >
            <option value="">— choose a team —</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} · {t.projectTitle}
                {state.scores.some(s => s.teamId === t.id && s.judgeId === JUDGE_ID) ? ' ✓' : ''}
              </option>
            ))}
          </select>
        </div>
        <Select
          label="Filter by track"
          value={trackFilter}
          onChange={e => { setTrackFilter(e.target.value); setSelectedTeamId(''); }}
          className="sm:w-44"
        >
          <option value="All">All tracks</option>
          {TRACKS.map(t => <option key={t} value={t}>{t}</option>)}
        </Select>
      </Card>

      {/* Score sheet */}
      {!selectedTeam ? (
        state.teams.length === 0
          ? <EmptyState message="No teams have been added yet. Ask the admin to add teams first." />
          : <EmptyState message="Select a team above to start scoring." />
      ) : (
        <Card className="p-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-5 pb-4 border-b border-[var(--border)]">
            <div className="flex-1">
              <h2 className="text-base font-semibold text-[var(--text)]">{selectedTeam.name}</h2>
              <p className="text-sm text-[var(--text-muted)]">{selectedTeam.projectTitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <TrackBadge track={selectedTeam.track} />
              <span className="text-xs text-[var(--text-muted)]">{selectedTeam.memberCount} members</span>
            </div>
          </div>
          <ScoreForm
            team={selectedTeam}
            judgeId={JUDGE_ID}
            existing={existing}
            roundOpen={state.roundOpen}
            onSave={handleSave}
          />
        </Card>
      )}

      {/* Summary of scored teams */}
      {state.teams.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-[var(--text-muted)] mb-3">
            Your scores ({state.scores.filter(s => s.judgeId === JUDGE_ID).length}/{state.teams.length} teams scored)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {state.teams.map(t => {
              const sheet = state.scores.find(s => s.teamId === t.id && s.judgeId === JUDGE_ID);
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTeamId(t.id)}
                  className="text-left p-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--text)] truncate">{t.name}</span>
                    {sheet
                      ? <span className="text-xs text-green-600 dark:text-green-400 font-medium shrink-0">✓ Scored</span>
                      : <span className="text-xs text-[var(--text-muted)] shrink-0">Not scored</span>
                    }
                  </div>
                  <TrackBadge track={t.track} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
