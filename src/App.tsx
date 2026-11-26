import { useState, useEffect } from 'react';
import type { AppState, Role } from './lib/types';
import { loadState, saveState } from './lib/store';
import { SEED } from './lib/seed';
import { Layout } from './components/Layout';
import { TeamsPage }      from './pages/TeamsPage';
import { ScoringPage }    from './pages/ScoringPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { RoundPage }      from './pages/RoundPage';

function getDefaultPage(role: Role): string {
  return role === 'admin' ? 'Teams' : 'Scoring';
}

export default function App() {
  const [state, setState]       = useState<AppState>(() => {
    const stored = loadState();
    // If no teams exist yet (fresh start), seed sample data
    if (stored.teams.length === 0) {
      saveState(SEED);
      return SEED;
    }
    return stored;
  });
  const [role, setRole]         = useState<Role>('admin');
  const [activePage, setActivePage] = useState<string>(() => getDefaultPage('admin'));
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('judgedesk_dark');
    if (stored) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('judgedesk_dark', String(darkMode));
  }, [darkMode]);

  function handleRoleChange(r: Role) {
    setRole(r);
    setActivePage(getDefaultPage(r));
  }

  function renderPage() {
    // Guard: judge cannot access admin pages
    if (role === 'judge' && (activePage === 'Teams' || activePage === 'Round')) {
      return <ScoringPage state={state} setState={setState} />;
    }
    switch (activePage) {
      case 'Teams':       return <TeamsPage      state={state} setState={setState} />;
      case 'Round':       return <RoundPage      state={state} setState={setState} />;
      case 'Leaderboard': return <LeaderboardPage state={state} />;
      case 'Scoring':     return <ScoringPage    state={state} setState={setState} />;
      default:            return <LeaderboardPage state={state} />;
    }
  }

  return (
    <Layout
      role={role}
      onRoleChange={handleRoleChange}
      darkMode={darkMode}
      onToggleDark={() => setDarkMode(d => !d)}
      activePage={activePage}
      onNavigate={setActivePage}
      roundOpen={state.roundOpen}
    >
      {renderPage()}
    </Layout>
  );
}
