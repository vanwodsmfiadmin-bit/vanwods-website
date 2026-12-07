// True when a CMS value has something to show: a non-empty string, or an object/list
// with at least one non-empty text inside. Used to drop list items staff have emptied.
export const filled = (v: unknown): boolean => {
  if (typeof v === 'string') return v.trim() !== '';
  if (typeof v === 'number' || typeof v === 'boolean') return false;
  if (Array.isArray(v)) return v.some(filled);
  if (v && typeof v === 'object') return Object.entries(v).some(([k, x]) => !k.endsWith('_position') && k !== 'icon' && filled(x));
  return false;
};
