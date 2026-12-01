<template>
  <!-- Horizontal no desktop, vertical no celular; a linha azul avança junto com a rolagem -->
  <ol ref="root" class="relative grid gap-5 sm:gap-10 lg:grid-cols-4 lg:gap-8">
    <span class="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-night-line lg:hidden"></span>
    <span data-fill-y class="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-brand lg:hidden"></span>
    <span class="absolute left-0 right-0 top-[7px] hidden h-px bg-night-line lg:block"></span>
    <span data-fill-x class="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-brand lg:block"></span>

    <li v-for="s in process" :key="s.n" data-step class="relative pl-9 lg:pl-0 lg:pt-10">
      <span data-node class="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 border-brand bg-brand lg:top-0"></span>
      <p class="font-mono text-xs text-blue-400">{{ s.n }}</p>
      <h3 class="mt-1 text-[1.1rem] font-semibold sm:mt-2 sm:text-[1.25rem] tracking-tight text-white">{{ s.title }}</h3>
      <p class="mt-1 max-w-[36ch] text-[0.9rem] leading-snug text-mute-dark sm:mt-2 sm:max-w-[30ch] sm:text-[0.95rem] sm:leading-relaxed">{{ s.text }}</p>
    </li>
  </ol>
</template>

<script setup>
import { gsap } from 'gsap'
import { process } from '~/utils/site'

const root = ref(null)

useScrollScene(root, (el, wide) => {
  const steps = gsap.utils.toArray('[data-step]', el)
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', end: wide ? 'top 32%' : 'bottom 60%', scrub: 0.6 } })
  tl.fromTo(el.querySelector(wide ? '[data-fill-x]' : '[data-fill-y]'), wide ? { scaleX: 0 } : { scaleY: 0 }, { ...(wide ? { scaleX: 1 } : { scaleY: 1 }), ease: 'none', duration: 4 }, 0)
  steps.forEach((step, i) => {
    tl.fromTo(step.querySelector('[data-node]'), { backgroundColor: '#0B1220', scale: 0.7 }, { backgroundColor: '#2563EB', scale: 1, duration: 0.35 }, i)
    tl.fromTo(step.querySelectorAll('p, h3'), { opacity: 0.18, y: 16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, i)
  })
})
</script>
