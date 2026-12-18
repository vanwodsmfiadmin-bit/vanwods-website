// Put items in the order staff chose in Pages CMS (a draggable list of keys).
// Keys missing from the list keep their standard order and go at the end; unknown keys are ignored.
export const inOrder = <T extends { key: string }>(items: T[], chosen: unknown): T[] => {
  const list = (Array.isArray(chosen) ? chosen : []).filter((k): k is string => typeof k === 'string');
  const rank = (k: string) => (list.includes(k) ? list.indexOf(k) : list.length + items.findIndex((i) => i.key === k));
  return [...items].sort((a, b) => rank(a.key) - rank(b.key));
};
