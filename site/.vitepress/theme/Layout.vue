<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useData } from 'vitepress'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import Home from './layouts/Home.vue'
import Page from './layouts/Page.vue'
import Download from './layouts/Download.vue'
import Blog from './layouts/Blog.vue'
import Post from './layouts/Post.vue'
import NotFound from './layouts/NotFound.vue'

// Every page names its layout in frontmatter (home, page, download, blog, post); anything else is a plain page
const layouts: Record<string, Component> = { home: Home, page: Page, download: Download, blog: Blog, post: Post }

const { frontmatter, page } = useData()
const current = computed(() => (page.value.isNotFound ? NotFound : layouts[frontmatter.value.layout] ?? Page))
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <main class="flex-1">
      <component :is="current" />
    </main>
    <SiteFooter />
  </div>
</template>
