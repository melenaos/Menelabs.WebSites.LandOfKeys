<script setup lang="ts">
import { products, type ProductKey } from '../../site'

const props = defineProps<{ product: ProductKey }>()
const { label, price } = products[props.product]
</script>

<template>
  <!-- To /checkout, not straight to Paddle: that page first says which email to use, and only it loads Paddle's script -->
  <p class="not-prose my-6">
    <a :href="`/checkout?buy=${product}`" class="btn-primary !text-white" :data-umami-event="`buy-${product}`">Buy the {{ label }}, {{ price }}</a>
  </p>
</template>
