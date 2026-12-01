<template>
  <!-- Faixa de destaque da frase: fundo próprio, separada da seção de soluções -->
  <section ref="root" class="relative overflow-hidden bg-night py-14 text-white sm:py-[110px] md:py-[170px]">
    <div class="band-glow absolute left-1/2 top-1/2 h-[760px] w-[1200px] -translate-x-1/2 -translate-y-1/2"></div>
    <div class="dots absolute inset-0" aria-hidden="true"></div>

    <!-- chaves de código que se aproximam do texto conforme a rolagem -->
    <span data-brace="left" class="brace pointer-events-none absolute left-[0.5%] top-1/2 hidden -translate-y-1/2 xl:block" aria-hidden="true">{</span>
    <span data-brace="right" class="brace pointer-events-none absolute right-[0.5%] top-1/2 hidden -translate-y-1/2 xl:block" aria-hidden="true">}</span>

    <div class="container-site relative">
      <span class="mx-auto mb-5 block h-1 w-12 sm:mb-10 sm:w-16 rounded-full bg-brand" aria-hidden="true"></span>
      <WordReveal text="Cada empresa trabalha de um jeito. Por isso o software precisa se adaptar a ela, e não o contrário." :highlight="['se', 'adaptar']" highlight-class="text-blue-400" />
    </div>
  </section>
</template>

<script setup>
import { gsap } from 'gsap'

const root = ref(null)

useScrollScene(root, (el) => {
  const st = () => ({ trigger: el, start: 'top bottom', end: 'center 45%', scrub: 0.5 })
  gsap.fromTo(el.querySelector('[data-brace="left"]'), { x: -180, opacity: 0 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: st() })
  gsap.fromTo(el.querySelector('[data-brace="right"]'), { x: 180, opacity: 0 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: st() })
})
</script>

<style scoped>
.band-glow {
  background: radial-gradient(closest-side, rgba(37, 99, 235, 0.45), rgba(37, 99, 235, 0.12) 55%, transparent);
  animation: breathe 7s ease-in-out infinite;
}
@keyframes breathe {
  50% { opacity: 0.65; }
}
.dots {
  background-image: radial-gradient(rgba(148, 197, 253, 0.28) 1.2px, transparent 1.2px);
  background-size: 26px 26px;
  -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, transparent 25%, #000 60%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, transparent 25%, #000 60%, transparent 100%);
}
.brace {
  font-family: 'Geist Mono', ui-monospace, monospace;
  font-size: clamp(8rem, 13vw, 14rem);
  font-weight: 300;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 2px rgba(96, 165, 250, 0.45);
}
@media (prefers-reduced-motion: reduce) {
  .band-glow { animation: none; }
}
</style>
