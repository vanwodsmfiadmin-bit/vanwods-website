// Projects and partners read without the content layer, so the menu (in every page) can list them.
type ProjectFront = { title?: string; menu_label?: string | null; order?: number | string | null; draft?: boolean | null };
const files = import.meta.glob<{ frontmatter: ProjectFront }>('../content/projects/*.md', { eager: true });

// The food processing facility has its own built-in page at /projects/food-processing/.
export const reservedProjects = ['food-processing', 'index'];

export const slugFromFile = (path: string) =>
  path.split('/').pop()!.replace(/\.md$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const orderOf = (o: unknown) => (o === null || o === undefined || o === '' || isNaN(Number(o)) ? 99 : Number(o));

export const projectList = Object.entries(files)
  .map(([path, mod]) => ({ slug: slugFromFile(path), ...mod.frontmatter, order: orderOf(mod.frontmatter.order) }))
  .filter((p) => p.title && !p.draft && !reservedProjects.includes(p.slug))
  .sort((a, b) => a.order - b.order || a.title!.localeCompare(b.title!));

// A project stores its partners as references from Pages CMS (normally the partner's file path).
// Match on the file name, and also on the partner's name in case a name was typed instead.
export const partnerKey = (v: string) => slugFromFile(v.trim());
