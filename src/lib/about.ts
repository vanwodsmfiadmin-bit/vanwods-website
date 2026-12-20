// The parts of "About us". Each part (except the short ones) also has a page of its own
// under /about/ (for example /about/history/), so nobody has to scroll through everything.
import about from '../data/about.json';
import trusteesData from '../data/trustees.json';
import { filled } from './filled';

const a = about as Record<string, any>;
const t = (x: unknown) => (typeof x === 'string' ? x.trim() : '');

export const trustees = (trusteesData.trustees ?? []).filter((x: any) => t(x?.name));

export const allParts = ['definition', 'values', 'history', 'mission', 'wide_photo', 'governance'] as const;
export type Part = (typeof allParts)[number];

// A part with nothing filled in is hidden everywhere (and its page is not built).
export const hasPart: Record<Part, boolean> = {
  definition: Boolean(t(a.definition_title) || t(a.definition)),
  values: [a.principles_title, a.principles_text, a.values_title].some((x) => t(x)) || (a.principles ?? []).some(filled) || (a.values ?? []).some(filled),
  history: Boolean(t(a.history_title) || t(a.history_text) || a.history_image) || (a.milestones ?? []).some(filled),
  mission: Boolean(t(a.mission_title) || t(a.mission)),
  wide_photo: true,
  governance: Boolean(t(a.governance_title) || t(a.governance)) || trustees.length > 0,
};

// Parts with a page of their own: address after /about/, and the page title.
// `parts`: what the page shows, top to bottom (the mission sits on the values page; owner, 2026-12-21).
export const partPages: { part: Part; parts: Part[]; slug: string; title: string }[] = [
  { part: 'values', parts: ['mission', 'values'], slug: 'values', title: t(a.values_page_title) || 'Mission and values' },
  { part: 'history', parts: ['history'], slug: 'history', title: t(a.history_page_title) || 'Our history' },
  { part: 'governance', parts: ['governance'], slug: 'governance', title: t(a.governance_page_title) || t(a.governance_title) || 'Governance' },
];
// A page is built while at least one of its parts has content.
export const pageReady = (p: { parts: Part[] }) => p.parts.some((k) => hasPart[k]);
