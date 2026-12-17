<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { contactEmail, paddleClientToken, siteUrl } from '../../site'

// Why here and not on api.landofkeys.com: Paddle opens a checkout only on a domain it has approved, and its
// reviewer needs a public page with our terms, privacy and refund policy. The app's API creates the transaction
// (with the account on it) and sends the browser here with ?_ptxn=; Paddle.js then opens that transaction's
// payment window by itself. This page never calls our API, and the webhook credits the account.
// The Paddle seller is shared with BootForm, whose site holds the default payment link, so the API names this
// page itself (Purchases:PayPageUrl). The website deploys only to production, so this is always live Paddle.

const PADDLE_JS_SRC = 'https://cdn.paddle.com/paddle/v2/paddle.js'

type Status = 'idle' | 'opening' | 'closed' | 'failed'
const status = ref<Status>('idle')

declare global {
  interface Window {
    Paddle?: { Initialize: (options: Record<string, unknown>) => void }
  }
}

let scriptEl: HTMLScriptElement | null = null

onMounted(() => {
  // Without a transaction there is nothing to open: this is then just the page a reviewer or a visitor reads.
  if (!new URLSearchParams(window.location.search).has('_ptxn')) return
  if (!paddleClientToken) {
    status.value = 'failed'
    return
  }

  status.value = 'opening'
  scriptEl = document.createElement('script')
  scriptEl.src = PADDLE_JS_SRC
  scriptEl.async = true
  scriptEl.onload = () => {
    try {
      window.Paddle?.Initialize({
        token: paddleClientToken,
        checkout: { settings: { successUrl: `${siteUrl}/thanks` } },
        eventCallback: (event: { name?: string }) => {
          if (event.name === 'checkout.closed') status.value = 'closed'
        },
      })
    } catch {
      status.value = 'failed'
    }
  }
  scriptEl.onerror = () => {
    status.value = 'failed'
  }
  document.head.appendChild(scriptEl)
})

onBeforeUnmount(() => scriptEl?.remove())
</script>

<template>
  <div aria-live="polite" class="my-8">
    <p v-if="status === 'opening'" class="rounded-xl bg-primary-tint px-5 py-4 font-semibold text-ink">
      Opening your secure payment window…
    </p>
    <p v-else-if="status === 'closed'" class="rounded-xl bg-primary-tint px-5 py-4 text-ink">
      You closed the payment window, and nothing was charged. To try again, go back to Land of Keys and open
      <strong>Unlock the full course</strong>.
    </p>
    <p v-else-if="status === 'failed'" class="rounded-xl border-2 border-accent bg-accent-panel px-5 py-4 text-accent-text">
      The payment window couldn't open. Check your connection and any ad blocker, then try again from Land of Keys.
      If it keeps happening, write to <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>.
    </p>
  </div>
</template>
