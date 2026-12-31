<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { contactEmail, paddleClientToken, products, siteUrl, type ProductKey } from '../../site'

// Why here and not on api.landofkeys.com: Paddle opens a checkout only on a domain it has approved, and its
// reviewer needs a public page with our terms, privacy and refund policy. The app's API creates the transaction
// (with the account on it) and sends the browser here with ?_ptxn=; Paddle.js then opens that transaction's
// payment window by itself. This page never calls our API, and the webhook credits the account.
// A purchase started on /pricing arrives with ?buy=<product> instead: no account is known, so the API records it under
// the email typed at Paddle, and the account with that email owns it from its next sign-in or check. Hence the note about
// the email before paying.
// The Paddle seller is shared with BootForm, whose site holds the default payment link, so the API names this
// page itself (Purchases:PayPageUrl). The website deploys only to production, so this is always live Paddle.

const PADDLE_JS_SRC = 'https://cdn.paddle.com/paddle/v2/paddle.js'

type Status = 'idle' | 'ready' | 'opening' | 'closed' | 'failed'
const status = ref<Status>('idle')
const product = ref<ProductKey | null>(null)

declare global {
  interface Window {
    Paddle?: {
      Initialize: (options: Record<string, unknown>) => void
      Checkout: { open: (options: Record<string, unknown>) => void }
    }
  }
}

let scriptEl: HTMLScriptElement | null = null

onMounted(() => {
  const query = new URLSearchParams(window.location.search)
  if (query.has('_ptxn')) {
    openPaddle()
    return
  }
  const buy = query.get('buy')
  if (buy && Object.hasOwn(products, buy)) {
    product.value = buy as ProductKey
    status.value = 'ready'
  }
  // With neither there is nothing to open: this is then just the page a reviewer or a visitor reads.
})

/** Loads Paddle.js. It opens the transaction in ?_ptxn= by itself; a product chosen on the site is opened here. */
function openPaddle() {
  if (!paddleClientToken) {
    status.value = 'failed'
    return
  }

  status.value = 'opening'
  if (window.Paddle && product.value) {
    openProduct(product.value)
    return
  }

  scriptEl?.remove()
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
          if (event.name === 'checkout.error') status.value = 'failed'
        },
      })
      if (product.value) openProduct(product.value)
    } catch {
      status.value = 'failed'
    }
  }
  scriptEl.onerror = () => {
    status.value = 'failed'
  }
  document.head.appendChild(scriptEl)
}

function openProduct(key: ProductKey) {
  window.Paddle?.Checkout.open({ items: [{ priceId: products[key].priceId, quantity: 1 }] })
}

onBeforeUnmount(() => scriptEl?.remove())
</script>

<template>
  <div aria-live="polite" class="my-8">
    <div v-if="product && status !== 'opening'" class="not-prose mb-6 rounded-xl bg-primary-tint px-5 py-5 text-ink">
      <p class="text-lg font-semibold">The {{ products[product].label }}, {{ products[product].price }} once</p>
      <p class="mt-2"><strong>Pay with the email you sign in to Land of Keys with.</strong> The course unlocks for the account with that email.</p>
      <p class="mt-2">No account yet? Use any email of yours, then sign in to the app with the same one.</p>
      <button type="button" class="btn-primary mt-4" @click="openPaddle">Continue to payment</button>
    </div>
    <p v-if="status === 'opening'" class="rounded-xl bg-primary-tint px-5 py-4 font-semibold text-ink">
      Opening your secure payment window…
    </p>
    <p v-else-if="status === 'closed'" class="rounded-xl bg-primary-tint px-5 py-4 text-ink">
      You closed the payment window. If you hadn't paid yet, nothing was charged.
      <template v-if="!product">To try again, go back to Land of Keys and open <strong>Unlock the full course</strong>.</template>
    </p>
    <p v-else-if="status === 'failed'" class="rounded-xl border-2 border-accent bg-accent-panel px-5 py-4 text-accent-text">
      The payment window couldn't open. Check your connection and any ad blocker, then try again.
      If it keeps happening, write to <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>.
    </p>
  </div>
</template>
