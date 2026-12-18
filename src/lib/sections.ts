// Helpers for staff-built sections (see Sections.astro).
type S = { heading: string; text: string; image: string; button_label: string; background: string };
export const usedSections = <T extends S>(list: T[]) => list.filter((s) => s.heading || s.text || s.image || s.button_label);
const bgs: Record<string, string> = { white: '#fff', sand: 'var(--sand)', green: 'var(--forest)' };
// Colour of the last section, so the ridge above the footer matches it.
export const lastBg = (list: S[], fallback = '#fff') => (list.length ? bgs[list[list.length - 1].background] ?? '#fff' : fallback);
