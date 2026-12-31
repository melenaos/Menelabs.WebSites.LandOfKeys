import { defineConfig, type HeadConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import { siteUrl, downloadUrl, googlePlayUrl, youtubeUrl, umamiWebsiteId, company, founder } from './site'

const pageUrl = (page: string) => `${siteUrl}/${page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`

// Structured data: one Organization (Menelabs, the publisher) and the app, referenced by @id from every page
const organizationId = `${siteUrl}/#organization`
const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: company.name,
  legalName: company.legalName,
  url: company.url,
  foundingDate: String(company.founded),
  address: { '@type': 'PostalAddress', addressLocality: company.city, addressCountry: 'GR' },
  founder: { '@type': 'Person', name: founder.name, url: founder.url },
}
const softwareApplication = {
  '@type': 'SoftwareApplication',
  '@id': `${siteUrl}/#app`,
  name: 'Land of Keys',
  description: 'An app for Windows and Android that teaches adult beginners to read music and play piano on their own digital piano.',
  url: `${siteUrl}/`,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Windows 10, Windows 11, Android 8.0 or later',
  downloadUrl: [downloadUrl, googlePlayUrl].filter(Boolean),
  publisher: { '@id': organizationId },
  sameAs: [youtubeUrl],
}

export default defineConfig({
  lang: 'en-US',
  title: 'Land of Keys',
  description: 'Learn to read music and play piano on your own digital piano. A calm, step-by-step piano course for adults, for Windows and Android.',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: `${siteUrl}/`,
    // Why: /checkout and /thanks are noindex steps of a purchase, not pages to find.
    transformItems: (items) => items.filter((item) => !item.url.startsWith('404') && !['checkout', 'thanks'].includes(item.url)),
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#1F6B66' }],
    ['link', { rel: 'preload', href: '/fonts/Inter-Regular.ttf', as: 'font', type: 'font/ttf', crossorigin: '' }],
    ['link', { rel: 'preload', href: '/fonts/Fraunces-Semibold.ttf', as: 'font', type: 'font/ttf', crossorigin: '' }],
    ['link', { rel: 'alternate', type: 'application/feed+json', title: 'Land of Keys blog', href: '/feed.json' }],
    // Umami, self-hosted at pulse.menelabs.com: no cookies, no IP stored. data-domains keeps previews and localhost out
    ...(umamiWebsiteId
      ? [['script', { defer: '', src: 'https://pulse.menelabs.com/p', 'data-website-id': umamiWebsiteId, 'data-domains': 'landofkeys.com' }] as HeadConfig]
      : []),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  transformPageData(pageData) {
    const fm = pageData.frontmatter
    if (fm.excerpt && !fm.description) pageData.description = fm.excerpt
  },

  transformHead({ pageData, siteConfig, page, description }) {
    const fm = pageData.frontmatter
    const isPost = fm.layout === 'post'
    const url = pageUrl(page)
    const title = pageData.title || siteConfig.site.title
    const image = fm.image ? `${siteUrl}${fm.image}` : undefined
    const head: HeadConfig[] = [
      ['meta', { property: 'og:type', content: isPost ? 'article' : 'website' }],
      ['meta', { property: 'og:site_name', content: 'Land of Keys' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' }],
      ['link', { rel: 'canonical', href: url }],
    ]
    if (image) {
      head.push(
        ['meta', { property: 'og:image', content: image }],
        ['meta', { property: 'og:image:width', content: '1200' }],
        ['meta', { property: 'og:image:height', content: '630' }],
        ['meta', { property: 'og:image:alt', content: fm.coverAlt ?? title }],
      )
    }
    if (pageData.isNotFound || fm.noindex) head.push(['meta', { name: 'robots', content: 'noindex, follow' }])

    const ldJson = (data: object) => head.push(['script', { type: 'application/ld+json' }, JSON.stringify(data)])

    if (page === 'index.md') {
      ldJson({ '@context': 'https://schema.org', '@graph': [organization, softwareApplication] })
    } else if (isPost) {
      const datePublished = fm.date ? new Date(fm.date).toISOString() : undefined
      const dateModified = pageData.lastUpdated ? new Date(pageData.lastUpdated).toISOString() : datePublished
      ldJson({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description,
        ...(image ? { image } : {}),
        datePublished,
        dateModified,
        author: { '@type': 'Person', name: fm.author || founder.name, url: founder.url },
        publisher: organization,
        about: { '@id': `${siteUrl}/#app` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      })
    }
    return head
  },

  // A JSON Feed of the blog, written next to the built pages
  async buildEnd(siteConfig) {
    const { createContentLoader } = await import('vitepress')
    const { writeFileSync } = await import('node:fs')
    const { join } = await import('node:path')
    const posts = (await createContentLoader('blog/*.md').load())
      .filter((p) => p.frontmatter.layout === 'post' && !p.frontmatter.draft)
      .sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date))
    const feed = {
      version: 'https://jsonfeed.org/version/1.1',
      title: 'Land of Keys blog',
      home_page_url: `${siteUrl}/`,
      feed_url: `${siteUrl}/feed.json`,
      items: posts.map((p) => ({
        id: `${siteUrl}${p.url}`,
        url: `${siteUrl}${p.url}`,
        title: p.frontmatter.title,
        summary: p.frontmatter.excerpt,
        ...(p.frontmatter.image ? { image: `${siteUrl}${p.frontmatter.image}` } : {}),
        date_published: new Date(p.frontmatter.date).toISOString(),
        authors: [{ name: p.frontmatter.author || founder.name }],
      })),
    }
    writeFileSync(join(siteConfig.outDir, 'feed.json'), JSON.stringify(feed, null, 2))
  },
})
