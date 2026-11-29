import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'
import { defineConfig, type Plugin } from 'vite'

const routes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/services', changefreq: 'monthly', priority: '0.8' },
  { path: '/designs', changefreq: 'weekly', priority: '0.9' },
  { path: '/3d-studio', changefreq: 'monthly', priority: '0.8' },
  { path: '/projects', changefreq: 'weekly', priority: '0.9' },
  { path: '/pricing', changefreq: 'monthly', priority: '0.8' },
  { path: '/book', changefreq: 'monthly', priority: '0.7' },
  { path: '/quote', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
]

const siteUrl = () => {
  const value =
    process.env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    'http://localhost:5173'
  const withProtocol = value.startsWith('http') ? value : `https://${value}`
  return withProtocol.replace(/\/+$/, '')
}

const seoFiles = (): Plugin => ({
  name: 'generate-seo-files',
  apply: 'build',
  generateBundle() {
    const origin = siteUrl()
    const sitemap = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes.map(
        ({ path, changefreq, priority }) =>
          `  <url><loc>${origin}${path}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`,
      ),
      '</urlset>',
      '',
    ].join('\n')
    const robots = [
      'User-agent: *',
      'Allow: /',
      '',
      'Disallow: /admin',
      'Disallow: /admin/login',
      'Disallow: /admin/denied',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n')

    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
})
