import settings from '../data/settings.json';
import menu from '../data/menu.json';
import products from '../data/products.json';
import food from '../data/food.json';
import chapter from '../data/chapter.json';
import partners from '../data/partners.json';
import projects from '../data/projects.json';
import about from '../data/about.json';
import { extraPages, slugFromFile } from './extraPages';
import { projectList } from './projects';
import { partPages, hasPart } from './about';

// Main menu, built from the list staff arrange in Pages CMS ("Menu", src/data/menu.json).
// Each row is a main menu item or a page "in the dropdown of the main item above",
// so staff move a page to another dropdown by dragging it below that item.
// Links to pages that are not ready (no Other services yet, food facility switched off,
// a draft extra page) are left out automatically. The breadcrumbs reuse these names.
type Link = { href: string; label: string };
export type NavItem = { label: string; href?: string; children?: Link[] };
type Row = { label?: string | null; level?: string | null; page?: string | null; extra_page?: string | null; address?: string | null; hidden?: boolean | null };

const hasOther = (products.other ?? []).some((o: any) => o?.name);

// The name a built-in page has on its own, used when a menu row has no name and in breadcrumbs.
const builtIn: Record<string, { label: string; ready?: boolean }> = {
  '/': { label: settings.breadcrumb_home || 'Home' },
  '/about/': { label: about.page_title || 'About us' },
  '/about/new-chapter/': { label: chapter.menu_label || chapter.page_title },
  '/about/partners/': { label: partners.menu_label || partners.page_title },
  '/products/savings/': { label: products.savings_title, ready: (products.savings ?? []).length > 0 },
  '/products/loans/': { label: products.loans_title, ready: (products.loans ?? []).length > 0 },
  '/products/other-services/': { label: products.other_title, ready: hasOther },
  '/projects/': { label: projects.page_title || 'Projects' },
  '/projects/food-processing/': { label: food.menu_label || food.title, ready: !!food.show_in_menu },
  '/news/': { label: settings.news_title || 'News' },
  '/contact/': { label: 'Contact' },
  '/support/': { label: 'Support us' },
  '/join/': { label: settings.join_button_label || 'Become a member' },
};
// About us parts with a page of their own (/about/values/ ...); not ready while the part is empty.
for (const p of partPages) builtIn[`/about/${p.slug}/`] = { label: p.title, ready: hasPart[p.part] };
for (const p of extraPages) builtIn[`/${p.slug}/`] = { label: p.menu_label || p.title! };
for (const p of projectList) builtIn[`/projects/${p.slug}/`] = { label: p.menu_label || p.title! };

const clean = (s?: string | null) => (typeof s === 'string' ? s.trim() : '');

// One menu row -> the links it stands for (none if the page is not ready; several for "each project").
const linksFor = (r: Row): Link[] => {
  const name = clean(r.label);
  if (clean(r.page) === 'auto:projects') return projectList.map((p) => ({ href: `/projects/${p.slug}/`, label: p.menu_label || p.title! }));
  const extra = clean(r.extra_page);
  if (extra) {
    const slug = slugFromFile(extra);
    const page = extraPages.find((p) => p.slug === slug);
    return page ? [{ href: `/${slug}/`, label: name || page.menu_label || page.title! }] : [];
  }
  const page = clean(r.page);
  if (page) {
    const known = builtIn[page];
    if (known?.ready === false) return [];
    const label = name || known?.label || '';
    return label ? [{ href: page, label }] : [];
  }
  const address = clean(r.address);
  if (address) {
    const href = /^(https?:|mailto:|tel:)/.test(address) ? address : `/${address.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
    const label = name || builtIn[href]?.label || '';
    return label ? [{ href, label }] : [];
  }
  return [];
};

const build = (): NavItem[] => {
  const groups: { label: string; href?: string; own: Link[]; children: Link[] }[] = [];
  let skipUnder = false;
  for (const r of (menu.items ?? []) as Row[]) {
    if (!r) continue;
    const under = r.level === 'under' && groups.length > 0;
    if (!under) {
      skipUnder = !!r.hidden;
      if (r.hidden) continue;
      const own = linksFor(r);
      const label = clean(r.label) || own[0]?.label || '';
      if (!label) { skipUnder = true; continue; }
      groups.push({ label, href: own[0]?.href, own, children: [] });
    } else if (!skipUnder && !r.hidden) {
      groups.at(-1)!.children.push(...linksFor(r));
    }
  }
  // A main item with pages under it opens a dropdown; without, it is a plain link (dropped if it goes nowhere).
  return groups.flatMap((g): NavItem[] => {
    if (g.children.length) return [{ label: g.label, href: g.href, children: g.children }];
    return g.href ? [{ label: g.label, href: g.href }] : [];
  });
};

export const nav: NavItem[] = build();

// The breadcrumb trail after "Home" for a page address.
// Pages that are not in the menu go under the page one level up (for example a project under Projects).
export const trailFor = (href: string): { label: string; href?: string }[] => {
  for (const n of nav) {
    if (!n.children) {
      if (n.href === href) return [{ label: n.label }];
      continue;
    }
    const child = n.children.find((c) => c.href === href);
    if (child) {
      return n.href === href ? [{ label: n.label }] : [{ label: n.label, href: n.href }, { label: child.label }];
    }
    if (n.href === href) return [{ label: n.label }];
  }
  const label = builtIn[href]?.label;
  if (!label) return [];
  const up = href.replace(/[^/]+\/$/, '');
  if (up === '/' || up === href) return [{ label }];
  const parent = trailFor(up);
  if (!parent.length) return [{ label }];
  const last = parent.at(-1)!;
  return [...parent.slice(0, -1), { label: last.label, href: last.href ?? up }, { label }];
};

export const pageName = (href: string) => trailFor(href).at(-1)?.label ?? '';
