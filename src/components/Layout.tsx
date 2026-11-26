import type { Role } from '../lib/types';
import { Moon, Sun, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  role: Role;
  onRoleChange: (r: Role) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  activePage: string;
  onNavigate: (page: string) => void;
  children: React.ReactNode;
  roundOpen: boolean;
}

const ADMIN_PAGES = ['Teams', 'Round', 'Leaderboard'];
const JUDGE_PAGES = ['Scoring', 'Leaderboard'];

export function Layout({ role, onRoleChange, darkMode, onToggleDark, activePage, onNavigate, children, roundOpen }: LayoutProps) {
  const pages = role === 'admin' ? ADMIN_PAGES : JUDGE_PAGES;

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col">
      {/* Demo banner */}
      <div className="bg-amber-500 text-black text-xs font-semibold text-center py-1.5 px-4">
        ⚠️ DEMO MODE — This is a test app with fictional data. No real events or people.
      </div>

      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] shadow-[var(--shadow)]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4">
          <div className="flex items-center gap-2 font-semibold text-[var(--text)] mr-auto">
            <Trophy size={18} className="text-[var(--primary)]" aria-hidden="true" />
            JudgeDesk
          </div>

          {/* Role switcher — always labelled as demo */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[var(--text-muted)] hidden sm:inline">Role:</span>
            <select
              value={role}
              onChange={e => onRoleChange(e.target.value as Role)}
              aria-label="Demo role switcher"
              className="h-9 px-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            >
              <option value="admin">Admin (Demo)</option>
              <option value="judge">Judge (Demo)</option>
            </select>
          </div>

          {/* Round status pill */}
          <span className={cn(
            'hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
            roundOpen
              ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'
              : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'
          )}>
            {roundOpen ? '● Round Open' : '● Round Closed'}
          </span>

          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-[var(--radius)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--border)] transition-colors"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Nav */}
        <nav aria-label="Main navigation">
          <div className="max-w-6xl mx-auto px-4 flex gap-1">
            {pages.map(page => (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                className={cn(
                  'px-4 py-2.5 text-sm font-medium border-b-2 transition-colors',
                  activePage === page
                    ? 'border-[var(--primary)] text-[var(--primary)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                )}
                aria-current={activePage === page ? 'page' : undefined}
              >
                {page}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        {children}
      </main>
    </div>
  );
}
