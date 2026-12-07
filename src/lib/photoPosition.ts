// Staff choose which part of a photo stays in view when its frame crops it.
// The keys are what Pages CMS saves (see `photoPositions` in .pages.yml).
const positions: Record<string, string> = {
  'left-little': '30% 50%',
  left: '0% 50%',
  'right-little': '70% 50%',
  right: '100% 50%',
  'top-little': '50% 30%',
  top: '50% 0%',
  'bottom-little': '50% 70%',
  bottom: '50% 100%',
};

export const photoPosition = (key?: string | null) => positions[key ?? ''] ?? '50% 50%';
