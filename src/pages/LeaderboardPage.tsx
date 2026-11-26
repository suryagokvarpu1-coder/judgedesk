import { useMemo, useState } from 'react';
import type { AppState } from '../lib/types';
import { TRACKS } from '../lib/types';
import { teamScore, avgTechDepth } from '../lib/types';
import { Card, EmptyState, Skeleton, TrackBadge } from '../components/ui';
import { cn } from '../lib/utils';

interface LeaderboardPageProps {
  state: AppState;
}

export function LeaderboardPage({ state }: LeaderboardPageProps) {
  const [trackFilter, setTrackFilter] = useState('All');
  const [loading] = useState(false);

  const ranked = useMemo(() => {
    const teams = trackFilter === 'All'
      ? state.teams
      : state.teams.filter(t => t.track === trackFilter);

    const withScores = teams.map(t => {
      const sc = teamScore(t.id, state.scores);
      const techAvg = avgTechDepth(t.id, state.scores);
      const judgeCount = new Set(state.scores.filter(s => s.teamId === t.id).map(s => s.judgeId)).size;
      return { team: t, score: sc, techAvg, judgeCount };
    });

    // Scored teams first, then unscored; within scored sort by score desc, then techAvg desc, then name asc
    const scored   = withScores.filter(x => x.score !== null).sort((a, b) => {
      if (b.score! !== a.score!) return b.score! - a.score!;
      if (b.techAvg !== a.techAvg) return b.techAvg - a.techAvg;
      return a.team.name.localeCompare(b.team.name);
    });
    const unscored = withScores.filter(x => x.score === null).sort((a, b) =>
      a.team.name.localeCompare(b.team.name)
    );

    return [...scored, ...unscored];
  }, [state, trackFilter]);

  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <h1 className="text-xl font-semibold text-[var(--text)]">Leaderboard</h1>
        <select
          value={trackFilter}
          onChange={e => setTrackFilter(e.target.value)}
          aria-label="Filter leaderboard by track"
          className="h-10 px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] self-start sm:self-auto"
        >
          <option value="All">All tracks</option>
          {TRACKS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {ranked.length === 0 ? (
        <EmptyState message="No teams to display." />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm" aria-label="Leaderboard">
            <thead>
              <tr className="border-b border-[var(--border)] text-left text-[var(--text-muted)]">
                <th className="px-4 py-3 font-medium w-12">#</th>
                <th className="px-4 py-3 font-medium">Team</th>
                <th className="px-4 py-3 font-medium">Track</th>
                <th className="px-4 py-3 font-medium text-right">Score</th>
                <th className="px-4 py-3 font-medium text-right">Judges</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((row, i) => {
                const isScoredGroup = row.score !== null;
                const rank = isScoredGroup ? i + 1 : null;
                return (
                  <tr
                    key={row.team.id}
                    className={cn(
                      'border-b border-[var(--border)] last:border-0 transition-colors',
                      i < 3 && isScoredGroup && 'bg-[var(--primary)]/5',
                    )}
                  >
                    <td className="px-4 py-3 font-bold text-[var(--text-muted)]">
                      {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank ? rank : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[var(--text)]">{row.team.name}</div>
                      <div className="text-xs text-[var(--text-muted)] truncate max-w-xs">{row.team.projectTitle}</div>
                    </td>
                    <td className="px-4 py-3"><TrackBadge track={row.team.track} /></td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[var(--text)]">
                      {row.score !== null ? row.score.toFixed(2) : <span className="text-[var(--text-muted)] font-normal font-sans">—</span>}
                    </td>
                    <td className="px-4 py-3 text-right text-[var(--text-muted)]">{row.judgeCount}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-4 py-2 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
            Score = Innovation×30% + Technical Depth×30% + Impact×25% + Presentation×15%. Ties broken by Technical Depth, then team name.
          </div>
        </Card>
      )}
    </div>
  );
}
