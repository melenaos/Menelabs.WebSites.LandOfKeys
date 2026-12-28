<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import DownloadButton from '../components/DownloadButton.vue'
import GooglePlayBadge from '../components/GooglePlayBadge.vue'
import { founder } from '../../site'

const { frontmatter } = useData()
const date = computed(() =>
  frontmatter.value.date
    ? new Date(frontmatter.value.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '',
)
</script>

<template>
  <article class="container-x max-w-3xl py-14 md:py-20">
    <a href="/blog/" class="text-sm font-semibold text-primary hover:text-primary-hover">← All posts</a>
    <header class="mt-6 mb-10">
      <h1 class="text-4xl font-semibold leading-tight sm:text-5xl">{{ frontmatter.title }}</h1>
      <p class="mt-5 text-sm text-muted">
        <time :datetime="frontmatter.date">{{ date }}</time>
        · by <a :href="founder.url" target="_blank" rel="noopener" class="hover:text-primary">{{ frontmatter.author ?? founder.name }}</a>
      </p>
    </header>
    <img v-if="frontmatter.image" :src="frontmatter.image" :alt="frontmatter.coverAlt ?? ''" width="1200" height="630" fetchpriority="high" class="mb-10 h-auto w-full rounded-2xl" />
    <Content class="prose-lok" />
    <aside class="mt-16 rounded-2xl bg-primary-tint p-8">
      <h2 class="font-display text-2xl font-semibold">Practise on your own piano</h2>
      <p class="mt-2 text-muted">Land of Keys teaches you to read music, one note at a time, on your own digital piano.</p>
      <div class="mt-5 flex flex-wrap items-center gap-3">
        <DownloadButton />
        <GooglePlayBadge />
      </div>
    </aside>
  </article>
</template>
