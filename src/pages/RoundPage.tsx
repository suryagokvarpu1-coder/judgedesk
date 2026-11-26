import type { AppState } from '../lib/types';
import { setRoundOpen, saveState } from '../lib/store';
import { Button, Card } from '../components/ui';
import { Lock, Unlock } from 'lucide-react';

interface RoundPageProps {
  state: AppState;
  setState: (s: AppState) => void;
}

export function RoundPage({ state, setState }: RoundPageProps) {
  function toggle() {
    const next = setRoundOpen(state, !state.roundOpen);
    saveState(next);
    setState(next);
  }

  const scored = new Set(state.scores.map(s => s.teamId)).size;

  return (
    <div className="flex flex-col gap-6 max-w-lg">
      <h1 className="text-xl font-semibold text-[var(--text)]">Round Control</h1>

      <Card className="p-6 flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full ${state.roundOpen ? 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'}`}>
            {state.roundOpen ? <Unlock size={22} /> : <Lock size={22} />}
          </div>
          <div>
            <p className="font-semibold text-[var(--text)] text-base">
              Round is currently <strong>{state.roundOpen ? 'open' : 'closed'}</strong>
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {state.roundOpen
                ? 'Judges can submit and edit scores.'
                : 'Scoring is locked. Judges cannot add or change scores.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-y border-[var(--border)]">
          <div>
            <p className="text-2xl font-bold text-[var(--text)]">{state.teams.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Total teams</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--text)]">{scored}</p>
            <p className="text-xs text-[var(--text-muted)]">Teams with ≥1 score</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--text)]">{state.scores.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Total score sheets</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--text)]">
              {state.teams.length > 0 ? state.teams.length - scored : 0}
            </p>
            <p className="text-xs text-[var(--text-muted)]">Teams unscored</p>
          </div>
        </div>

        <Button
          variant={state.roundOpen ? 'danger' : 'primary'}
          onClick={toggle}
          className="w-full"
        >
          {state.roundOpen ? (
            <><Lock size={16} aria-hidden="true" /> Close round</>
          ) : (
            <><Unlock size={16} aria-hidden="true" /> Re-open round</>
          )}
        </Button>

        {!state.roundOpen && (
          <p className="text-xs text-[var(--text-muted)] text-center">
            Re-opening will allow judges to submit and edit scores again.
          </p>
        )}
      </Card>
    </div>
  );
}
