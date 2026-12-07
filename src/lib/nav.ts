import food from '../data/food.json';
import { extraPages } from './extraPages';

// Main menu. The breadcrumbs reuse these names so both always match.
export const nav = [
  { href: '/about/', label: 'About us' },
  { href: '/loans-savings/', label: 'Loans & savings' },
  { href: '/news/', label: 'News' },
  { href: '/contact/', label: 'Contact' },
  ...(food.show_in_menu ? [{ href: '/food-processing/', label: food.menu_label || 'Food processing' }] : []),
  ...extraPages.filter((p) => p.show_in_menu).map((p) => ({ href: `/${p.slug}/`, label: p.menu_label || p.title! })),
  { href: '/support/', label: 'Support us' },
];

// Pages that are not in the menu but still need a name in the breadcrumbs.
const extra: Record<string, string> = {
  '/join/': 'Become a member',
  '/food-processing/': food.menu_label || 'Food processing',
};

for (const p of extraPages) extra[`/${p.slug}/`] = p.menu_label || p.title!;

export const pageName = (href: string) => nav.find((n) => n.href === href)?.label ?? extra[href] ?? '';
