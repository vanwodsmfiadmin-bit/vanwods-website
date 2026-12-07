import food from '../data/food.json';

// Main menu. The breadcrumbs reuse these names so both always match.
export const nav = [
  { href: '/about/', label: 'About us' },
  { href: '/loans-savings/', label: 'Loans & savings' },
  { href: '/news/', label: 'News' },
  { href: '/contact/', label: 'Contact' },
  ...(food.show_in_menu ? [{ href: '/food-processing/', label: food.menu_label || 'Food processing' }] : []),
  { href: '/support/', label: 'Support us' },
];

// Pages that are not in the menu but still need a name in the breadcrumbs.
const extra: Record<string, string> = {
  '/join/': 'Become a member',
  '/food-processing/': food.menu_label || 'Food processing',
};

export const pageName = (href: string) => nav.find((n) => n.href === href)?.label ?? extra[href] ?? '';
