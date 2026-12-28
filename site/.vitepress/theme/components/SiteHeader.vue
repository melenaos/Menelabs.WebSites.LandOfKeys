<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vitepress'
import Logo from './Logo.vue'

const links = [
  { text: 'How it works', href: '/#how-it-works' },
  { text: 'Pricing', href: '/pricing' },
  { text: 'Blog', href: '/blog/' },
  { text: 'About', href: '/about' },
]
const open = ref(false)
const route = useRoute()
const isActive = (href: string) => href !== '/#how-it-works' && route.path.startsWith(href.replace(/\/$/, ''))
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-ink/10 bg-page/90 backdrop-blur">
    <div class="container-x flex h-16 items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5 font-display text-xl font-semibold text-ink">
        <Logo />
        Land of Keys
      </a>
      <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm font-semibold transition-colors hover:text-primary"
          :class="isActive(link.href) ? 'text-primary' : 'text-muted'"
        >{{ link.text }}</a>
        <!-- To the page with both stores, so no "download" event here: that one counts clicks to the Microsoft Store -->
        <a href="/download" class="btn-primary !px-5 !py-2 !text-sm">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></svg>
          Download
        </a>
      </nav>
      <button
        class="rounded-lg p-2 text-ink md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        aria-label="Menu"
        @click="open = !open"
      >
        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
    <nav v-if="open" id="mobile-nav" class="container-x flex flex-col gap-1 pb-4 md:hidden" aria-label="Main">
      <a v-for="link in links" :key="link.href" :href="link.href" class="rounded-lg px-2 py-2 font-semibold text-ink hover:bg-primary-tint" @click="open = false">{{ link.text }}</a>
      <a href="/download" class="btn-primary mt-2" @click="open = false">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></svg>
        Download
      </a>
    </nav>
  </header>
</template>
