<script setup lang="ts">
import Logo from './Logo.vue'
import { company, contactEmail, youtubeUrl } from '../../site'

const year = new Date().getFullYear()
const columns = [
  {
    title: 'Land of Keys',
    links: [
      { text: 'How it works', href: '/#how-it-works' },
      { text: 'Pricing', href: '/pricing' },
      { text: 'Download', href: '/download' },
      { text: 'Blog', href: '/blog/' },
      { text: 'YouTube', href: youtubeUrl, external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { text: 'About', href: '/about' },
      { text: 'Menelabs', href: company.url, external: true },
      { text: 'Contact', href: `mailto:${contactEmail}` },
    ],
  },
  {
    title: 'Legal',
    links: [
      { text: 'Terms of use and sale', href: '/terms' },
      { text: 'Privacy policy', href: '/privacy' },
    ],
  },
]
</script>

<template>
  <footer class="border-t border-ink/10 bg-surface">
    <div class="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <a href="/" class="flex items-center gap-2.5 font-display text-lg font-semibold text-ink">
          <Logo />
          Land of Keys
        </a>
        <p class="mt-3 text-sm leading-relaxed text-muted">Learn to read music and play piano, on your own digital piano.</p>
      </div>
      <div v-for="col in columns" :key="col.title">
        <h2 class="font-sans text-sm font-semibold uppercase tracking-widest text-muted">{{ col.title }}</h2>
        <ul class="mt-3 space-y-2">
          <li v-for="link in col.links" :key="link.href">
            <a
              :href="link.href"
              class="text-sm text-ink hover:text-primary"
              v-bind="link.external ? { target: '_blank', rel: 'noopener' } : {}"
            >{{ link.text }}</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-ink/10">
      <div class="container-x flex flex-col gap-2 py-5 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {{ year }} {{ company.legalName }}. All rights reserved.</p>
        <p>Made in {{ company.city }}, {{ company.country }} by <a :href="company.url" target="_blank" rel="noopener" class="hover:text-primary">menelabs.com</a></p>
      </div>
    </div>
  </footer>
</template>
