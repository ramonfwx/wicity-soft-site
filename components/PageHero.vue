<template>
  <section class="bg-night text-white">
    <div class="container-site pb-10 pt-7 sm:pb-16 sm:pt-16 md:pb-24 md:pt-24">
      <p class="eyebrow rise !text-blue-400">{{ eyebrow }}</p>
      <h1 class="t-display rise mt-5 max-w-[20ch] text-[clamp(1.85rem,5.6vw,4.6rem)]" style="--d: 90ms"><slot /></h1>
      <p v-if="lede" class="rise mt-3 max-w-[54ch] text-base text-mute-dark sm:mt-6 sm:text-[1.1rem]" style="--d: 180ms">{{ lede }}</p>
      <div v-if="$slots.actions" class="rise mt-5 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3" style="--d: 270ms"><slot name="actions" /></div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  lede: { type: String, default: '' }
})
</script>
