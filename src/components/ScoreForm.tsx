import { useState } from 'react';
import type { Team, ScoreSheet } from '../lib/types';
import { CRITERIA } from '../lib/types';
import { generateId } from '../lib/seed';
import { Button, Textarea } from './ui';

interface ScoreFormProps {
  team: Team;
  judgeId: string;
  existing?: ScoreSheet;
  roundOpen: boolean;
  onSave: (sheet: ScoreSheet) => void;
}

type ScoreField = 'innovation' | 'technicalDepth' | 'impact' | 'presentation';

interface FormErrors {
  innovation?: string;
  technicalDepth?: string;
  impact?: string;
  presentation?: string;
  comment?: string;
}

function validateScore(val: string): string | undefined {
  const n = parseInt(val, 10);
  if (val === '' || isNaN(n)) return 'Required.';
  if (n < 1 || n > 10) return 'Must be 1–10.';
  return undefined;
}

export function ScoreForm({ team, judgeId, existing, roundOpen, onSave }: ScoreFormProps) {
  const [scores, setScores] = useState<Record<ScoreField, string>>({
    innovation:     String(existing?.innovation     ?? ''),
    technicalDepth: String(existing?.technicalDepth ?? ''),
    impact:         String(existing?.impact         ?? ''),
    presentation:   String(existing?.presentation   ?? ''),
  });
  const [comment, setComment] = useState(existing?.comment ?? '');
  const [errors, setErrors]   = useState<FormErrors>({});
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);

  if (!roundOpen) {
    return (
      <div className="rounded-[var(--radius)] bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 text-amber-800 dark:text-amber-300 text-sm">
        🔒 Scoring is closed. The round has ended and no changes can be made.
      </div>
    );
  }

  function validate(): boolean {
    const e: FormErrors = {};
    for (const c of CRITERIA) {
      const err = validateScore(scores[c.key as ScoreField]);
      if (err) (e as Record<string, string>)[c.key] = err;
    }
    if (comment.length > 300) e.comment = 'Max 300 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    await Promise.resolve();
    onSave({
      id:             existing?.id ?? generateId(),
      teamId:         team.id,
      judgeId,
      innovation:     parseInt(scores.innovation, 10),
      technicalDepth: parseInt(scores.technicalDepth, 10),
      impact:         parseInt(scores.impact, 10),
      presentation:   parseInt(scores.presentation, 10),
      comment:        comment.trim(),
      submittedAt:    new Date().toISOString(),
    });
    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CRITERIA.map(c => (
          <div key={c.key} className="flex flex-col gap-1">
            <label htmlFor={`score-${c.key}`} className="text-sm font-medium text-[var(--text)]">
              {c.label} <span className="text-[var(--text-muted)] font-normal">({(c.weight * 100).toFixed(0)}%)</span>
            </label>
            <input
              id={`score-${c.key}`}
              type="number"
              min="1"
              max="10"
              step="1"
              value={scores[c.key as ScoreField]}
              onChange={e => setScores(prev => ({ ...prev, [c.key]: e.target.value }))}
              placeholder="1–10"
              className="h-11 px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent text-sm"
            />
            {errors[c.key as ScoreField] && (
              <p className="text-xs text-red-500">{errors[c.key as ScoreField]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <Textarea
          label={`Comment (optional, ${comment.length}/300)`}
          value={comment}
          onChange={e => setComment(e.target.value)}
          error={errors.comment}
          placeholder="Any notes about this team's performance…"
          maxLength={301} // let the user type to 301 so we can show the error
        />
      </div>

      {success && (
        <p className="text-sm text-green-600 dark:text-green-400 font-medium">✓ Score saved successfully.</p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : existing ? 'Update score' : 'Submit score'}
        </Button>
      </div>
    </form>
  );
}
