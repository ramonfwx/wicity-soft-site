<template>
  <div :class="center ? 'text-center' : ''">
    <p v-reveal class="eyebrow" :class="dark ? '!text-blue-400' : ''">{{ eyebrow }}</p>
    <h2 v-lines class="t-title mt-4 max-w-[20ch] text-[clamp(1.6rem,4.2vw,3.25rem)]" :class="[dark ? 'text-white' : 'text-ink', center ? 'mx-auto' : '']">{{ title }}</h2>
    <p v-if="text" v-reveal="120" class="mt-3 max-w-[56ch] text-base sm:mt-5 sm:text-[1.05rem]" :class="[dark ? 'text-mute-dark' : 'text-mute', center ? 'mx-auto' : '']">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  dark: { type: Boolean, default: false },
  center: { type: Boolean, default: false }
})
</script>
