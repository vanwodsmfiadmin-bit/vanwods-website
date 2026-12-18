import fs from 'node:fs';
import settings from '../data/settings.json';

// Staff can upload a new logo in the CMS; empty means the standard VANWODS logo.
// If the uploaded file cannot be found (for example a name with special characters), fall back to the standard logo.
const uploaded = settings.logo?.trim() ?? '';
export const logoSrc = uploaded && [uploaded, uploaded.normalize('NFC'), uploaded.normalize('NFD')].some((u) => fs.existsSync('public' + u))
  ? uploaded : '/vanwods-logo.png';
