<script setup lang="ts">
import { data as posts } from '../posts.data'

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div class="container-x max-w-4xl py-14 md:py-20">
    <header>
      <p class="eyebrow">Blog</p>
      <h1 class="mt-3 text-4xl font-semibold sm:text-5xl">Notes on learning piano as an adult</h1>
      <p class="mt-5 text-lg text-muted">Reading music, practising well, and what’s new in Land of Keys.</p>
    </header>
    <ul class="mt-12 space-y-6">
      <li v-for="p in posts" :key="p.url">
        <a :href="p.url" class="group block overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-ink/5 transition hover:ring-primary/40 md:flex md:items-center">
          <!-- Decorative here: the title next to it says the same -->
          <img v-if="p.image" :src="p.image" alt="" width="1200" height="630" class="h-auto w-full md:ml-8 md:w-72 md:shrink-0 md:rounded-xl" />
          <div class="p-6 sm:p-8">
            <time :datetime="p.date" class="text-sm text-muted">{{ formatDate(p.date) }}</time>
            <h2 class="mt-2 text-2xl font-semibold group-hover:text-primary">{{ p.title }}</h2>
            <p class="mt-3 leading-relaxed text-muted">{{ p.excerpt }}</p>
            <span class="mt-4 inline-block text-sm font-semibold text-primary">Read →</span>
          </div>
        </a>
      </li>
    </ul>
    <p v-if="!posts.length" class="mt-12 text-muted">The first posts are on their way.</p>
  </div>
</template>
