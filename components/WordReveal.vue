<template>
  <!-- Frase que "acende" palavra por palavra conforme a rolagem -->
  <p ref="root" class="t-title mx-auto max-w-[24ch] text-center text-[clamp(1.5rem,5vw,4.2rem)]">
    <span v-for="(w, i) in words" :key="i"><span data-word :class="highlight.includes(w) ? highlightClass : ''">{{ w }}</span>{{ ' ' }}</span>
  </p>
</template>

<script setup>
import { gsap } from 'gsap'

const props = defineProps({
  text: { type: String, required: true },
  highlight: { type: Array, default: () => [] },
  highlightClass: { type: String, default: 'text-brand' }
})
const words = computed(() => props.text.split(' '))
const root = ref(null)

useScrollScene(root, (el) => {
  gsap.fromTo(el.querySelectorAll('[data-word]'), { opacity: 0.12 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true } })
})
</script>
