// Extra pages made by staff in Pages CMS (src/content/pages). Read here without the
// content layer so the menu (in every page) can list them.
type Front = { title?: string; menu_label?: string | null; show_in_menu?: boolean | null; menu_group?: string | null; draft?: boolean | null };
const files = import.meta.glob<{ frontmatter: Front }>('../content/pages/*.md', { eager: true });

// Addresses that already belong to a built-in page; an extra page may not take them.
export const reserved = ['about', 'contact', 'join', 'loans-savings', 'news', 'support', 'food-processing', 'products', 'projects', '404', 'index', 'uploads'];

// The web address of a page, made from its file name ("Our Insurance.md" -> "our-insurance").
export const slugFromFile = (path: string) =>
  path.split('/').pop()!.replace(/\.md$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const extraPages = Object.entries(files)
  .map(([path, mod]) => ({ slug: slugFromFile(path), ...mod.frontmatter }))
  .filter((p) => p.title && !p.draft && !reserved.includes(p.slug));
