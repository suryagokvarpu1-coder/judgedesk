export type Track = 'Web' | 'AI' | 'Social Impact';

export interface Team {
  id: string;
  name: string;
  projectTitle: string;
  track: Track;
  memberCount: number;
}

export interface ScoreSheet {
  id: string;
  teamId: string;
  judgeId: string;
  innovation: number;    // 1-10
  technicalDepth: number;// 1-10
  impact: number;        // 1-10
  presentation: number;  // 1-10
  comment: string;       // max 300 chars
  submittedAt: string;   // ISO string
}

export interface AppState {
  teams: Team[];
  scores: ScoreSheet[];
  roundOpen: boolean;
}

export type Role = 'admin' | 'judge';

export const CRITERIA = [
  { key: 'innovation',     label: 'Innovation',       weight: 0.30 },
  { key: 'technicalDepth', label: 'Technical Depth',  weight: 0.30 },
  { key: 'impact',         label: 'Impact',           weight: 0.25 },
  { key: 'presentation',  label: 'Presentation',     weight: 0.15 },
] as const;

export type CriterionKey = typeof CRITERIA[number]['key'];

export const TRACKS: Track[] = ['Web', 'AI', 'Social Impact'];

export function weightedTotal(sheet: ScoreSheet): number {
  return (
    sheet.innovation     * 0.30 +
    sheet.technicalDepth * 0.30 +
    sheet.impact         * 0.25 +
    sheet.presentation   * 0.15
  );
}

/** Average weighted total across all judges for a team */
export function teamScore(teamId: string, scores: ScoreSheet[]): number | null {
  const sheets = scores.filter(s => s.teamId === teamId);
  if (sheets.length === 0) return null;
  const sum = sheets.reduce((acc, s) => acc + weightedTotal(s), 0);
  return sum / sheets.length;
}

export function avgTechDepth(teamId: string, scores: ScoreSheet[]): number {
  const sheets = scores.filter(s => s.teamId === teamId);
  if (sheets.length === 0) return 0;
  return sheets.reduce((acc, s) => acc + s.technicalDepth, 0) / sheets.length;
}
