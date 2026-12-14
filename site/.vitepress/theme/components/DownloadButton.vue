<script setup lang="ts">
import { downloadUrl } from '../../site'

defineProps<{ label?: string; ghost?: boolean }>()
const href = downloadUrl || '/download'
</script>

<template>
  <a :href="href" :class="ghost ? 'btn-ghost' : 'btn-primary'" data-umami-event="download">
    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M3 5.5 10.5 4.5v7H3zM11.5 4.4 21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.4z" />
    </svg>
    {{ label ?? 'Download for Windows' }}
  </a>
</template>
