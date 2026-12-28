<script setup lang="ts">
import { googlePlayUrl } from '../../site'
</script>

<template>
  <!-- Google's own badge file, never redrawn or recoloured. Its transparent edge is the clear space the brand rules ask for,
       so the negative margin only lines the drawn badge up with what is beside it (keep a gap of 12px around it). -->
  <a :href="googlePlayUrl" class="-m-3 inline-block shrink-0" data-umami-event="download-google-play">
    <img src="/google-play-badge.png" alt="Get it on Google Play" width="646" height="250" class="!m-0 h-auto w-[190px] max-w-none" />
  </a>
</template>
