<template>
  <!-- Ícones dos projetos flutuando nas laterais; andam em ritmos diferentes ao rolar -->
  <div ref="root" class="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
    <div v-for="(it, i) in items" :key="i" :data-speed="it.speed" class="absolute" :class="it.pos">
      <div class="float flex flex-col items-center gap-2.5" :style="{ animationDelay: `${i * -1.3}s` }">
        <span class="grid place-items-center rounded-[26px] shadow-[0_22px_40px_-22px_rgba(15,23,42,0.45)]" :class="[it.big ? 'h-[88px] w-[88px]' : 'h-14 w-14 rounded-2xl', it.tone]" :style="{ transform: `rotate(${it.tilt}deg)` }">
          <component :is="it.icon" :size="it.big ? 38 : 24" :stroke-width="1.7" />
        </span>
        <span v-if="it.label" class="rounded-full border border-line bg-white px-3 py-1 text-[0.75rem] font-medium text-ink shadow-sm">{{ it.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { gsap } from 'gsap'
import { Headset, Link2, QrCode, Router, Wifi } from 'lucide-vue-next'

// grandes = um por projeto; pequenos = detalhes do que eles fazem
const items = [
  { icon: Link2, label: 'Linksouw', big: true, tilt: -8, speed: 90, pos: 'left-[7%] top-[18%]', tone: 'bg-brand text-white' },
  { icon: QrCode, tilt: 12, speed: 170, pos: 'left-[18%] bottom-[12%] hidden lg:block', tone: 'border border-line bg-white text-brand' },
  { icon: Wifi, label: 'WiCity', big: true, tilt: 9, speed: 140, pos: 'right-[7%] top-[14%]', tone: 'bg-night text-white' },
  { icon: Headset, label: 'Central JSouzaNet', big: true, tilt: -6, speed: 70, pos: 'right-[9%] bottom-[10%]', tone: 'border border-line bg-white text-brand' },
  { icon: Router, tilt: -14, speed: 190, pos: 'right-[21%] top-[52%] hidden xl:block', tone: 'bg-brand-soft text-brand' }
]
const root = ref(null)

useScrollScene(root, (el) => {
  el.querySelectorAll('[data-speed]').forEach((node) => {
    const s = Number(node.dataset.speed)
    gsap.fromTo(node, { y: s * 0.6 }, { y: -s * 0.6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
  })
})
</script>

<style scoped>
.float { animation: float 5s ease-in-out infinite; }
@keyframes float { 50% { transform: translateY(-14px); } }
@media (prefers-reduced-motion: reduce) {
  .float { animation: none; }
}
</style>
