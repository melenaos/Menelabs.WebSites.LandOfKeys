<script setup lang="ts">
import { data as posts } from '../posts.data'
import HeroArt from '../components/HeroArt.vue'
import DownloadButton from '../components/DownloadButton.vue'
import GooglePlayBadge from '../components/GooglePlayBadge.vue'
import BuyButton from '../components/BuyButton.vue'
import { products, type ProductKey } from '../../site'

const latest = posts.slice(0, 3)

const steps = [
  { n: '1', title: 'Connect your piano', text: 'Plug your digital piano into your computer with a USB cable, or connect it to your computer or Android phone over Bluetooth MIDI.' },
  { n: '2', title: 'Read the next note', text: 'Real sheet music on a grand staff. Each note shows which hand and finger to use, and the key lights up on the screen.' },
  { n: '3', title: 'Play it on your piano', text: 'The lesson waits until you press the right key. No timer chasing you. Take the time you need to read.' },
]

const features = [
  { title: 'A map of 27 worlds', text: 'Follow a winding road from Keyboard Village to The Grand Stage, in three levels. The first five worlds are free, and ticks mark what you have done.' },
  { title: 'A daily coach', text: 'About 20 to 30 minutes a day: a warm-up, the pieces going rusty, your next new steps and a song.' },
  { title: 'Reading pages and drills', text: 'Short pages with keyboard pictures, then quick drills: find the letter, the finger, the note on the staff, the interval.' },
  { title: 'Songs you know', text: 'A ladder of public-domain songs, each adding one new thing, and favourites like Für Elise, the Can-Can and The Entertainer.' },
  { title: 'Practise your way', text: 'One hand at a time, a few bars on a loop, or play along at 50, 75 or 100 % speed. A clean run with both hands earns up to three stars.' },
  { title: 'Listen first', text: 'Hear a piece before you play it, on your piano’s own sound, with the highlight following along.' },
]

const offers: { key: ProductKey; title: string; text: string }[] = [
  { key: 'full-course', title: 'Full course', text: 'All 27 worlds and every song, for one person, on Windows and Android.' },
  { key: 'full-course-family', title: 'Family licence', text: 'The same full course for three people, each with their own account.' },
]
</script>

<template>
  <!-- Hero -->
  <section class="overflow-hidden">
    <div class="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
      <div>
        <p class="eyebrow">Piano lessons for adults · Windows and Android</p>
        <h1 class="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Learn to read music on your own piano</h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Land of Keys connects to your digital piano and teaches you, one calm step at a time, to read real sheet music
          and play it with both hands.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <DownloadButton />
          <GooglePlayBadge />
          <a href="#buy" class="btn-ghost">Buy the full course, {{ products['full-course'].price }}</a>
        </div>
        <p class="mt-4 text-sm text-muted">For Windows 10 and 11, and Android 8.0 or later, with a digital piano that has MIDI.</p>
      </div>
      <div class="rounded-[2rem] bg-primary-tint p-4 shadow-sm sm:p-8">
        <HeroArt />
      </div>
    </div>
  </section>

  <!-- How it works -->
  <section id="how-it-works" class="scroll-mt-20 bg-surface py-16 md:py-24">
    <div class="container-x">
      <p class="eyebrow">How it works</p>
      <h2 class="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">Your piano, a screen, and a lesson that waits for you</h2>
      <ol class="mt-12 grid gap-6 md:grid-cols-3">
        <li v-for="step in steps" :key="step.n" class="rounded-2xl border border-ink/10 bg-page p-6">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-white">{{ step.n }}</span>
          <h3 class="mt-5 text-xl font-semibold">{{ step.title }}</h3>
          <p class="mt-2 leading-relaxed text-muted">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Features -->
  <section class="py-16 md:py-24">
    <div class="container-x">
      <p class="eyebrow">What’s inside</p>
      <h2 class="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">A whole beginner course, from the first key to two hands</h2>
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="f in features" :key="f.title" class="rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-ink/5">
          <h3 class="text-lg font-semibold">{{ f.title }}</h3>
          <p class="mt-2 leading-relaxed text-muted">{{ f.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Buy -->
  <section id="buy" class="scroll-mt-20 bg-surface py-16 md:py-24">
    <div class="container-x">
      <p class="eyebrow">Buy once</p>
      <h2 class="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">One payment, no subscription</h2>
      <p class="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        The first five worlds are free, so try them with your piano first. The full course then unlocks on Windows and
        Android with the same account, and you can have your money back within 14 days.
      </p>
      <div class="mt-10 grid gap-6 md:grid-cols-2">
        <div v-for="offer in offers" :key="offer.key" class="rounded-2xl border border-ink/10 bg-page p-6 sm:p-8">
          <h3 class="text-xl font-semibold">{{ offer.title }}</h3>
          <p class="mt-3 font-display text-4xl font-semibold text-ink">{{ products[offer.key].price }} <span class="font-sans text-base font-normal text-muted">once</span></p>
          <p class="mt-3 leading-relaxed text-muted">{{ offer.text }}</p>
          <BuyButton :product="offer.key" />
        </div>
      </div>
      <a href="/pricing" class="mt-6 inline-block font-semibold text-primary underline underline-offset-2">What’s included, and how buying works</a>
    </div>
  </section>

  <!-- Do Re Mi -->
  <section class="bg-accent-panel py-16 md:py-20">
    <div class="container-x grid items-center gap-10 md:grid-cols-2">
      <div>
        <p class="eyebrow">Note names</p>
        <h2 class="mt-3 text-3xl font-semibold sm:text-4xl">Do Re Mi, or C D E</h2>
        <p class="mt-4 text-lg leading-relaxed text-muted">
          Learned your notes as Do, Re, Mi, like in Greece, Italy, France or Spain? That’s how Land of Keys names them.
          Prefer letters? Switch to C D E, and every name in the app follows.
        </p>
      </div>
      <div class="grid grid-cols-7 gap-1.5 text-center font-display text-lg font-semibold sm:text-2xl" aria-hidden="true">
        <span v-for="n in ['Do','Re','Mi','Fa','Sol','La','Si']" :key="n" class="rounded-t-lg bg-surface py-3 text-primary">{{ n }}</span>
        <span v-for="n in ['C','D','E','F','G','A','B']" :key="n" class="rounded-b-lg bg-surface/60 py-3 text-accent-text">{{ n }}</span>
      </div>
    </div>
  </section>

  <!-- Household and privacy -->
  <section class="py-16 md:py-24">
    <div class="container-x grid gap-6 md:grid-cols-2">
      <div class="rounded-2xl bg-surface p-8 shadow-sm ring-1 ring-ink/5">
        <h2 class="text-2xl font-semibold">One device, the whole household</h2>
        <p class="mt-3 leading-relaxed text-muted">“Who’s practising?” Each learner picks their name and gets their own progress and settings.</p>
      </div>
      <div class="rounded-2xl bg-surface p-8 shadow-sm ring-1 ring-ink/5">
        <h2 class="text-2xl font-semibold">No account needed</h2>
        <p class="mt-3 leading-relaxed text-muted">
          Use the free part as a guest, and your progress stays on your device. Sign in only if you want your progress on
          more than one device, or the full course. <a href="/privacy" class="font-semibold text-primary underline underline-offset-2">Our privacy policy</a>
        </p>
      </div>
    </div>
  </section>

  <!-- Blog -->
  <section v-if="latest.length" class="bg-surface py-16 md:py-24">
    <div class="container-x">
      <div class="flex items-end justify-between gap-4">
        <h2 class="text-3xl font-semibold">From the blog</h2>
        <a href="/blog/" class="text-sm font-semibold text-primary hover:text-primary-hover">All posts →</a>
      </div>
      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <a v-for="p in latest" :key="p.url" :href="p.url" class="group rounded-2xl border border-ink/10 bg-page p-6 transition hover:border-primary/40">
          <h3 class="text-lg font-semibold group-hover:text-primary">{{ p.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ p.excerpt }}</p>
        </a>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="py-16 md:py-24">
    <div class="container-x">
      <div class="rounded-[2rem] bg-primary px-6 py-14 text-center text-white sm:px-12">
        <h2 class="text-3xl font-semibold !text-white sm:text-4xl">Your piano is waiting</h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-white/80">Twenty minutes a day, at your own pace.</p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <DownloadButton class="!bg-white !text-primary hover:!bg-primary-tint" />
          <GooglePlayBadge />
        </div>
      </div>
    </div>
  </section>
</template>
