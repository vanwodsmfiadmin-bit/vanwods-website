import settings from '../data/settings.json';
import products from '../data/products.json';
import food from '../data/food.json';
import chapter from '../data/chapter.json';
import partners from '../data/partners.json';
import projects from '../data/projects.json';
import { extraPages } from './extraPages';
import { projectList } from './projects';
import { inOrder } from './order';

// Main menu. Some items open a small list of pages underneath (About us, Products, Projects).
// The breadcrumbs reuse these names so both always match. All names are edited in Pages CMS.
type Link = { href: string; label: string };
export type NavItem = { label: string; href?: string; children?: Link[] };

const hasOther = (products.other ?? []).some((o: any) => o?.name);
const extraIn = (group: string): Link[] =>
  extraPages
    .filter((p) => p.show_in_menu && (p.menu_group || 'top') === group)
    .map((p) => ({ href: `/${p.slug}/`, label: p.menu_label || p.title! }));
const keep = (links: Link[]) => links.filter((l) => l.label);
const group = (label: string, href: string | undefined, children: Link[]): NavItem[] => {
  const c = keep(children);
  return label && c.length ? [{ label, href, children: c }] : [];
};

// The order of the menu items, of the pages under About us, and of Products is chosen in Pages CMS.
const parts = (list: { key: string; items: () => any[] }[], chosen: unknown) => inOrder(list, chosen).flatMap((p) => p.items());
const st: any = settings;
const pr: any = products;

export const nav: NavItem[] = parts([
  { key: 'about', items: () => group(settings.menu_about || 'About us', '/about/', [
    ...parts([
      { key: 'main', items: () => [{ href: '/about/', label: settings.menu_about_main || settings.menu_about || 'About us' }] },
      { key: 'chapter', items: () => [{ href: '/about/new-chapter/', label: chapter.menu_label }] },
      { key: 'partners', items: () => [{ href: '/about/partners/', label: partners.menu_label }] },
    ], st.menu_about_order),
    ...extraIn('about'),
  ]) },
  { key: 'products', items: () => group(products.page_title || 'Products', undefined, [
    ...parts([
      { key: 'loans', items: () => [{ href: '/products/loans/', label: (products.loans ?? []).length ? products.loans_title : '' }] },
      { key: 'savings', items: () => [{ href: '/products/savings/', label: (products.savings ?? []).length ? products.savings_title : '' }] },
      { key: 'other', items: () => [{ href: '/products/other-services/', label: hasOther ? products.other_title : '' }] },
    ], pr.order),
    ...extraIn('products'),
  ]) },
  { key: 'projects', items: () => group(settings.menu_projects || 'Projects', '/projects/', [
    { href: '/projects/', label: settings.menu_projects_all || projects.page_title },
    ...projectList.map((p) => ({ href: `/projects/${p.slug}/`, label: p.menu_label || p.title! })),
    ...(food.show_in_menu ? [{ href: '/projects/food-processing/', label: food.menu_label || 'Food processing' }] : []),
    ...extraIn('projects'),
  ]) },
  { key: 'news', items: () => keep([{ href: '/news/', label: settings.menu_news || 'News' }]) },
  { key: 'contact', items: () => keep([{ href: '/contact/', label: settings.menu_contact || 'Contact' }]) },
  { key: 'extra', items: () => extraIn('top') },
  { key: 'support', items: () => keep([{ href: '/support/', label: settings.menu_support || 'Support us' }]) },
], st.menu_order);

// Pages that are not in the menu but still need a name in the breadcrumbs.
const extra: Record<string, { label: string; parent?: NavItem }> = {
  '/join/': { label: settings.join_button_label || 'Become a member' },
  '/projects/food-processing/': {
    label: food.menu_label || 'Food processing',
    parent: nav.find((n) => n.href === '/projects/'),
  },
};
for (const p of extraPages) extra[`/${p.slug}/`] ??= { label: p.menu_label || p.title! };

// The breadcrumb trail after "Home" for a page address.
export const trailFor = (href: string): { label: string; href?: string }[] => {
  for (const n of nav) {
    if (!n.children) {
      if (n.href === href) return [{ label: n.label }];
      continue;
    }
    if (n.href === href) return [{ label: n.label }];
    const child = n.children.find((c) => c.href === href);
    if (child) return [{ label: n.label, href: n.href }, { label: child.label }];
  }
  const e = extra[href];
  if (!e) return [];
  return e.parent ? [{ label: e.parent.label, href: e.parent.href }, { label: e.label }] : [{ label: e.label }];
};

export const pageName = (href: string) => trailFor(href).at(-1)?.label ?? '';
