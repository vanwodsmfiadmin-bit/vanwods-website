import { getCollection } from 'astro:content';
import { slugFromFile } from './projects';

// Partners in the order staff chose ("Position in the list"), then by name.
export const getPartners = async () =>
  (await getCollection('partners', ({ data }) => !data.hidden && data.name.trim() !== ''))
    .map((e) => ({ key: slugFromFile(e.filePath ?? e.id), ...e.data }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

type P = Awaited<ReturnType<typeof getPartners>>[number];
// A project's partner list holds references saved by Pages CMS (the partner's file path).
// Match on the file name, or on the partner's name if a name was typed instead.
export const pickPartners = (all: P[], refs: string[]) =>
  refs
    .map((r) => all.find((p) => p.key === slugFromFile(r) || p.name.trim().toLowerCase() === r.trim().toLowerCase()))
    .filter((p): p is P => Boolean(p))
    .filter((p, i, list) => list.indexOf(p) === i);
