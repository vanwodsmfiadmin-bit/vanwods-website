import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://vanwods.vanwodsmfi.workers.dev',
  trailingSlash: 'always',
  // Old addresses keep working after the menu was reorganised (Products, Projects).
  redirects: {
    '/loans-savings/': '/products/loans/',
    '/products/': '/products/loans/',
    '/food-processing/': '/projects/food-processing/',
    '/about/mission/': '/about/values/',
  },
});
