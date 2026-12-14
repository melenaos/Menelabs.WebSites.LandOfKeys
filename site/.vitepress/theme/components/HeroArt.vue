<script setup lang="ts">
// A drawn lesson: one bar on the treble staff, the next note waiting, and the key to press lit below.
// White keys from middle C; the lit one is E (Mi), the note the learner reads next.
const whiteKeys = Array.from({ length: 10 }, (_, i) => i)
const blackAfter = [0, 1, 3, 4, 5, 7, 8] // C#, D#, F#, G#, A#, C#, D#
const staffLines = [0, 1, 2, 3, 4]
</script>

<template>
  <svg viewBox="0 0 420 300" role="img" aria-label="A lesson: the next note on the staff and the key to play, lit on the keyboard below" class="h-auto w-full">
    <rect x="0" y="0" width="420" height="300" rx="24" fill="#fff" />
    <!-- Staff -->
    <g transform="translate(30 40)">
      <line v-for="l in staffLines" :key="l" x1="0" :y1="l * 14" x2="360" :y2="l * 14" stroke="#1D2B2A" stroke-opacity=".55" stroke-width="1.5" />
      <text x="2" y="48" font-family="Fraunces, Georgia, serif" font-size="64" fill="#1D2B2A">𝄞</text>
      <!-- Played notes: C D (middle C needs a ledger line) -->
      <line x1="84" y1="70" x2="112" y2="70" stroke="#1D2B2A" stroke-opacity=".55" stroke-width="1.5" />
      <ellipse cx="98" cy="70" rx="9" ry="6.5" fill="#2E8B57" transform="rotate(-20 98 70)" />
      <ellipse cx="148" cy="63" rx="9" ry="6.5" fill="#2E8B57" transform="rotate(-20 148 63)" />
      <!-- Next note: E, waiting -->
      <ellipse cx="198" cy="56" rx="9" ry="6.5" fill="#2563A8" transform="rotate(-20 198 56)" />
      <circle cx="198" cy="56" r="17" fill="none" stroke="#2563A8" stroke-width="2" stroke-dasharray="4 4" />
      <text x="198" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="#2563A8">Mi · 3</text>
      <!-- Still to come -->
      <ellipse cx="248" cy="49" rx="9" ry="6.5" fill="#1D2B2A" fill-opacity=".25" transform="rotate(-20 248 49)" />
      <ellipse cx="298" cy="42" rx="9" ry="6.5" fill="#1D2B2A" fill-opacity=".25" transform="rotate(-20 298 42)" />
      <line x1="340" y1="0" x2="340" y2="56" stroke="#1D2B2A" stroke-opacity=".55" stroke-width="1.5" />
    </g>
    <!-- Keyboard -->
    <g transform="translate(30 170)">
      <rect v-for="k in whiteKeys" :key="'w' + k" :x="k * 36" y="0" width="34" height="100" rx="4"
        :fill="k === 2 ? '#2563A8' : '#F2F4F1'" stroke="#1D2B2A" stroke-opacity=".2" />
      <rect v-for="b in blackAfter" :key="'b' + b" :x="b * 36 + 24" y="0" width="22" height="60" rx="3" fill="#1D2B2A" />
      <text x="89" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#fff">Mi</text>
    </g>
  </svg>
</template>
