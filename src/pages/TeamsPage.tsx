import { useState, useMemo } from 'react';
import type { Team, AppState } from '../lib/types';
import { TRACKS } from '../lib/types';
import { upsertTeam, deleteTeam, saveState } from '../lib/store';
import { Button, Card, Modal, EmptyState, Skeleton, TrackBadge } from '../components/ui';
import { TeamForm } from '../components/TeamForm';
import { Pencil, Trash2, Plus, Search } from 'lucide-react';

const PAGE_SIZE = 10;

interface TeamsPageProps {
  state: AppState;
  setState: (s: AppState) => void;
}

export function TeamsPage({ state, setState }: TeamsPageProps) {
  const [search, setSearch]           = useState('');
  const [trackFilter, setTrackFilter] = useState<string>('All');
  const [page, setPage]               = useState(1);
  const [modalOpen, setModalOpen]     = useState(false);
  const [editing, setEditing]         = useState<Team | undefined>();
  const [confirmId, setConfirmId]     = useState<string | null>(null);
  const [loading]                     = useState(false); // kept for 4-state demo if needed

  const filtered = useMemo(() => {
    return state.teams.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
                          t.projectTitle.toLowerCase().includes(search.toLowerCase());
      const matchTrack  = trackFilter === 'All' || t.track === trackFilter;
      return matchSearch && matchTrack;
    });
  }, [state.teams, search, trackFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSave(team: Team) {
    const next = upsertTeam(state, team);
    saveState(next);
    setState(next);
    setModalOpen(false);
    setEditing(undefined);
  }

  function handleDelete(id: string) {
    const next = deleteTeam(state, id);
    saveState(next);
    setState(next);
    setConfirmId(null);
  }

  function openAdd() { setEditing(undefined); setModalOpen(true); }
  function openEdit(t: Team) { setEditing(t); setModalOpen(true); }

  // Reset to page 1 on filter change
  function handleSearch(v: string) { setSearch(v); setPage(1); }
  function handleTrack(v: string) { setTrackFilter(v); setPage(1); }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-[var(--text)]">Teams <span className="text-[var(--text-muted)] font-normal text-base">({state.teams.length})</span></h1>
        <Button onClick={openAdd} size="sm">
          <Plus size={15} aria-hidden="true" />
          Add team
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search by name or project…"
            value={search}
            onChange={e => handleSearch(e.target.value)}
            aria-label="Search teams"
            className="w-full h-10 pl-9 pr-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm"
          />
        </div>
        <select
          value={trackFilter}
          onChange={e => handleTrack(e.target.value)}
          aria-label="Filter by track"
          className="h-10 px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
        >
          <option value="All">All tracks</option>
          {TRACKS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Table */}
      <Card className="overflow-x-auto">
        {filtered.length === 0 ? (
          <EmptyState
            message={state.teams.length === 0 ? 'No teams yet. Add the first one!' : 'No teams match your filters.'}
            action={state.teams.length === 0 ? <Button size="sm" onClick={openAdd}><Plus size={15} />Add team</Button> : undefined}
          />
        ) : (
          <>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-left text-[var(--text-muted)]">
                  <th className="px-4 py-3 font-medium">Team</th>
                  <th className="px-4 py-3 font-medium">Project</th>
                  <th className="px-4 py-3 font-medium">Track</th>
                  <th className="px-4 py-3 font-medium text-center">Members</th>
                  <th className="px-4 py-3 font-medium sr-only">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((team, i) => (
                  <tr
                    key={team.id}
                    className={i % 2 === 1 ? 'bg-[var(--bg)]/50' : ''}
                  >
                    <td className="px-4 py-3 font-medium text-[var(--text)] whitespace-nowrap">{team.name}</td>
                    <td className="px-4 py-3 text-[var(--text-muted)] max-w-xs truncate">{team.projectTitle}</td>
                    <td className="px-4 py-3"><TrackBadge track={team.track} /></td>
                    <td className="px-4 py-3 text-center text-[var(--text-muted)]">{team.memberCount}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(team)}
                          aria-label={`Edit ${team.name}`}
                          className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--border)] transition-colors"
                        >
                          <Pencil size={14} aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => setConfirmId(team.id)}
                          aria-label={`Delete ${team.name}`}
                          className="p-1.5 rounded text-[var(--text-muted)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-[var(--border)]">
                <span className="text-xs text-[var(--text-muted)]">
                  {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length}
                </span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost" size="sm"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >←</Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <Button
                      key={p} size="sm"
                      variant={p === currentPage ? 'primary' : 'ghost'}
                      onClick={() => setPage(p)}
                      aria-label={`Page ${p}`}
                      aria-current={p === currentPage ? 'page' : undefined}
                    >{p}</Button>
                  ))}
                  <Button
                    variant="ghost" size="sm"
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >→</Button>
                </div>
              </div>
            )}
          </>
        )}
      </Card>

      {/* Add/Edit modal */}
      <Modal
        open={modalOpen}
        title={editing ? `Edit ${editing.name}` : 'Add team'}
        onClose={() => { setModalOpen(false); setEditing(undefined); }}
      >
        <TeamForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setModalOpen(false); setEditing(undefined); }}
        />
      </Modal>

      {/* Delete confirm modal */}
      <Modal
        open={confirmId !== null}
        title="Delete team?"
        onClose={() => setConfirmId(null)}
      >
        {confirmId && (() => {
          const team = state.teams.find(t => t.id === confirmId);
          return (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-[var(--text)]">
                Delete <strong>{team?.name}</strong>? This will also remove all their scores. This cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setConfirmId(null)}>Cancel</Button>
                <Button variant="danger" onClick={() => handleDelete(confirmId)}>Delete</Button>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
