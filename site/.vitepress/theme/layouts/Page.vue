<script setup lang="ts">
import { useData } from 'vitepress'
const { frontmatter } = useData()
</script>

<template>
  <article class="container-x max-w-3xl py-14 md:py-20">
    <header class="mb-10">
      <p v-if="frontmatter.eyebrow" class="eyebrow">{{ frontmatter.eyebrow }}</p>
      <h1 class="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{{ frontmatter.title }}</h1>
      <p v-if="frontmatter.lead" class="mt-5 text-lg leading-relaxed text-muted">{{ frontmatter.lead }}</p>
    </header>
    <Content class="prose-lok" />
  </article>
</template>
