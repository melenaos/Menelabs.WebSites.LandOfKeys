<script setup lang="ts">
import { useData } from 'vitepress'
import DownloadButton from '../components/DownloadButton.vue'
import GooglePlayBadge from '../components/GooglePlayBadge.vue'
import { contactEmail } from '../../site'

const { frontmatter } = useData()

// Only what was tried: on Android that is Bluetooth, not yet a USB cable
const platforms = [
  {
    title: 'On Windows',
    needs: [
      'Windows 11, or Windows 10 (version 1809 or later)',
      'A digital piano or keyboard with a USB port for a computer, or with Bluetooth MIDI',
      'For USB: a data cable, not a charging-only one',
    ],
  },
  {
    title: 'On Android',
    needs: [
      'A phone with Android 8.0 or later',
      'A digital piano or keyboard with Bluetooth MIDI',
      'Bluetooth switched on, on the phone and on the piano',
    ],
  },
]

const steps = [
  { title: 'Install the app', text: 'Get it from the Microsoft Store or Google Play. The store keeps it up to date.' },
  { title: 'Say who’s practising', text: 'Pick your name, a course (complete beginner, or you know your way around the keys) and how notes are named: Do Re Mi or C D E.' },
  { title: 'Connect your piano', text: 'Switch the piano on. On a USB cable, Windows and the app find it by themselves. For Bluetooth, open the piano page in the app, choose your piano and press “Use this one”.' },
  { title: 'Play the first lesson', text: 'Start at Keyboard Village, the first world on the map. The lesson waits until you press the right key.' },
]
</script>

<template>
  <!-- Hero -->
  <section class="overflow-hidden">
    <div class="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
      <div>
        <p class="eyebrow">{{ frontmatter.eyebrow }}</p>
        <h1 class="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{{ frontmatter.title }}</h1>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-muted">{{ frontmatter.lead }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <DownloadButton />
          <GooglePlayBadge />
        </div>
        <p class="mt-5 max-w-xl text-sm leading-relaxed text-muted">
          The first five worlds are free, with no account. The full course is one purchase for both Windows and Android, with no subscription:
          <a href="/pricing" class="font-semibold text-primary underline underline-offset-2">see pricing</a>
        </p>
      </div>
      <div class="relative pb-10 pr-6 sm:pr-10">
        <img src="/images/download/windows-lesson.webp" width="1280" height="720" fetchpriority="high"
          alt="A lesson in Land of Keys on Windows: Ode to Joy on a grand staff, with the next key lit on the keyboard below"
          class="h-auto w-full rounded-xl shadow-lg ring-1 ring-ink/10" />
        <img src="/images/download/android-lesson.webp" width="540" height="960"
          alt="A lesson in Land of Keys on an Android phone: Hot Cross Buns, with the next key lit"
          class="absolute bottom-0 right-0 h-auto w-[27%] rounded-2xl border-4 border-ink shadow-xl" />
      </div>
    </div>
  </section>

  <!-- What you need -->
  <section class="bg-surface py-16 md:py-20">
    <div class="container-x">
      <h2 class="text-3xl font-semibold sm:text-4xl">What you need</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-2">
        <div v-for="p in platforms" :key="p.title" class="rounded-2xl border border-ink/10 bg-page p-6 sm:p-8">
          <h3 class="text-xl font-semibold">{{ p.title }}</h3>
          <ul class="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
            <li v-for="n in p.needs" :key="n">{{ n }}</li>
          </ul>
        </div>
      </div>
      <p class="mt-6 leading-relaxed text-muted">
        Not sure what your piano has? Look for “USB TO HOST” near its ports, or “Bluetooth MIDI” in its manual. Bluetooth audio alone isn’t enough:
        it plays music through the piano, but doesn’t send the keys you press.
      </p>
    </div>
  </section>

  <!-- Steps -->
  <section class="py-16 md:py-20">
    <div class="container-x">
      <h2 class="text-3xl font-semibold sm:text-4xl">From download to first note</h2>
      <ol class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(s, i) in steps" :key="s.title" class="rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink/5">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-white">{{ i + 1 }}</span>
          <h3 class="mt-5 text-lg font-semibold">{{ s.title }}</h3>
          <p class="mt-2 leading-relaxed text-muted">{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Help -->
  <section class="bg-surface py-16 md:py-20">
    <div class="container-x">
      <h2 class="text-3xl font-semibold sm:text-4xl">Good to know</h2>
      <div class="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
        <div>
          <h3 class="text-lg font-semibold">The app doesn’t find my piano</h3>
          <p class="mt-2 leading-relaxed text-muted">
            Over Bluetooth, disconnect the piano from any other device, switch it off and on, then press “Search again”. On a cable, try another one.
            More in <a href="/blog/connect-digital-piano-to-pc" class="font-semibold text-primary underline underline-offset-2">how to connect a digital piano to a PC</a>.
          </p>
        </div>
        <div>
          <h3 class="text-lg font-semibold">My keyboard has no speakers</h3>
          <p class="mt-2 leading-relaxed text-muted">On Windows, choose “This computer” on the piano page. A recorded upright piano then plays through your computer as you press the keys.</p>
        </div>
        <div>
          <h3 class="text-lg font-semibold">I use more than one device</h3>
          <p class="mt-2 leading-relaxed text-muted">
            Sign in on each with an emailed code, Google or Microsoft, and your progress goes with you. Otherwise you don’t need an account. See our
            <a href="/privacy" class="font-semibold text-primary underline underline-offset-2">privacy policy</a>.
          </p>
        </div>
        <div>
          <h3 class="text-lg font-semibold">I’m still stuck</h3>
          <p class="mt-2 leading-relaxed text-muted">
            Write to <a :href="`mailto:${contactEmail}`" class="font-semibold text-primary underline underline-offset-2">{{ contactEmail }}</a> with your piano’s model, and we’ll help.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
