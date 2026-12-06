import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { business, serviceAreas, services } from './src/data/businessData.js'

/**
 * Injects SEO tags and editable LocalBusiness structured data from
 * src/data/businessData.js into index.html at dev & build time.
 * No ratings, reviews or credentials are emitted — only factual,
 * editable business details.
 */
function seoFromBusinessData() {
  const title = `${business.fullName} | Lawn Care & Landscaping in ${business.location.city}, ${business.location.region}`
  const description = `${business.description} Reliable scheduling, clean results and free estimates. ${business.tagline}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: 'https://en.wikipedia.org/wiki/Landscaping',
    name: business.fullName,
    slogan: business.tagline,
    description: business.description,
    url: business.siteUrl,
    image: `${business.siteUrl}/og-image.jpg`,
    logo: `${business.siteUrl}/favicon.svg`,
    telephone: business.phone.tel,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      ...(business.location.streetAddress && { streetAddress: business.location.streetAddress }),
      ...(business.location.postalCode && { postalCode: business.location.postalCode }),
      addressLocality: business.location.city,
      addressRegion: business.location.region,
      addressCountry: business.location.country,
    },
    areaServed: serviceAreas.map((a) => ({ '@type': 'City', name: `${a.name}, ${business.location.region}` })),
    knowsAbout: services.map((s) => s.title),
    sameAs: business.social.map((s) => s.href).filter((h) => !/\.com\/$|business\/$/.test(h)),
  }
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'seo-from-business-data',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SEO_TITLE%', esc(title))
        .replaceAll('%SEO_DESCRIPTION%', esc(description))
        .replaceAll('%SITE_URL%', business.siteUrl)
        .replace('<!--JSON_LD-->', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`)
    },
  }
}

export default defineConfig(({ mode }) => ({
  // GitHub Pages project site lives at /garden/ (`npm run build:pages`); everything else uses /
  base: mode === 'pages' ? '/garden/' : '/',
  plugins: [react(), tailwindcss(), seoFromBusinessData()],
  build: {
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\/](react|react-dom|react-router|react-router-dom|scheduler)[\/]/ },
            { name: 'motion', test: /node_modules[\/](framer-motion|motion-dom|motion-utils)[\/]/ },
          ],
        },
      },
    },
  },
}))
