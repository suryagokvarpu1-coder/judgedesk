import { useState } from 'react';
import type { Team } from '../lib/types';
import { TRACKS } from '../lib/types';
import { generateId } from '../lib/seed';
import { Button, Input, Select } from './ui';

interface TeamFormProps {
  initial?: Team;
  onSave: (team: Team) => void;
  onCancel: () => void;
}

interface FormErrors {
  name?: string;
  projectTitle?: string;
  memberCount?: string;
}

export function TeamForm({ initial, onSave, onCancel }: TeamFormProps) {
  const [name, setName]               = useState(initial?.name ?? '');
  const [projectTitle, setProjectTitle] = useState(initial?.projectTitle ?? '');
  const [track, setTrack]             = useState<Team['track']>(initial?.track ?? 'Web');
  const [memberCount, setMemberCount] = useState(String(initial?.memberCount ?? ''));
  const [errors, setErrors]           = useState<FormErrors>({});
  const [saving, setSaving]           = useState(false);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!name.trim())         e.name = 'Team name is required.';
    if (!projectTitle.trim()) e.projectTitle = 'Project title is required.';
    const mc = parseInt(memberCount, 10);
    if (isNaN(mc) || mc < 1 || mc > 20) e.memberCount = 'Enter a number between 1 and 20.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    // Simulate minimal async (keeps submit disabled while in-flight)
    await Promise.resolve();
    onSave({
      id:           initial?.id ?? generateId(),
      name:         name.trim(),
      projectTitle: projectTitle.trim(),
      track,
      memberCount:  parseInt(memberCount, 10),
    });
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <Input
        label="Team name"
        value={name}
        onChange={e => setName(e.target.value)}
        error={errors.name}
        placeholder="e.g. ByteForge"
        autoFocus
      />
      <Input
        label="Project title"
        value={projectTitle}
        onChange={e => setProjectTitle(e.target.value)}
        error={errors.projectTitle}
        placeholder="e.g. AI-powered code review assistant"
      />
      <Select
        label="Track"
        value={track}
        onChange={e => setTrack(e.target.value as Team['track'])}
      >
        {TRACKS.map(t => <option key={t} value={t}>{t}</option>)}
      </Select>
      <Input
        label="Member count"
        type="number"
        min="1"
        max="20"
        value={memberCount}
        onChange={e => setMemberCount(e.target.value)}
        error={errors.memberCount}
        placeholder="e.g. 3"
      />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={saving}>Cancel</Button>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : initial ? 'Save changes' : 'Add team'}
        </Button>
      </div>
    </form>
  );
}
