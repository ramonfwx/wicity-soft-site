<template>
  <!-- "Do jeito que o seu negócio precisa": as peças chegam soltas e se encaixam -->
  <div class="relative mx-auto -my-10 h-[260px] w-[260px] scale-[0.56] sm:mb-0 sm:mt-12 sm:scale-100 lg:mx-0" aria-hidden="true">
    <div v-for="(p, i) in pieces" :key="i" class="piece absolute grid h-[112px] w-[112px] place-items-center rounded-3xl" :class="p.class" :style="{ '--x': p.x, '--y': p.y, '--r': p.r }">
      <component :is="p.icon" :size="40" :stroke-width="1.6" :class="p.spin ? 'gear' : ''" />
    </div>
    <!-- selo de encaixe completo -->
    <span class="done absolute left-1/2 top-1/2 -ml-7 -mt-7 grid h-14 w-14 place-items-center rounded-full border-4 border-snow bg-ink text-white">
      <Check :size="26" :stroke-width="3" />
    </span>
  </div>
</template>

<script setup>
import { Check, Puzzle, Settings, TrendingUp, Users } from 'lucide-vue-next'

const pieces = [
  { icon: Settings, spin: true, x: '-44px', y: '-36px', r: '-18deg', class: 'left-3 top-3 bg-brand text-white' },
  { icon: Users, x: '46px', y: '-30px', r: '16deg', class: 'right-3 top-3 border border-line bg-white text-brand' },
  { icon: TrendingUp, x: '-40px', y: '40px', r: '14deg', class: 'bottom-3 left-3 border border-line bg-white text-brand' },
  { icon: Puzzle, x: '48px', y: '38px', r: '-20deg', class: 'bottom-3 right-3 bg-brand-soft text-brand' }
]
</script>

<style scoped>
.piece {
  box-shadow: 0 18px 36px -22px rgba(15, 23, 42, 0.45);
  animation: fit 6s cubic-bezier(0.7, 0, 0.2, 1) infinite;
}
@keyframes fit {
  0%, 10% { transform: translate(var(--x), var(--y)) rotate(var(--r)); }
  34%, 76% { transform: none; }
  100% { transform: translate(var(--x), var(--y)) rotate(var(--r)); }
}
.done {
  animation: done 6s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
}
@keyframes done {
  0%, 33% { transform: scale(0); opacity: 0; }
  42%, 74% { transform: scale(1); opacity: 1; }
  82%, 100% { transform: scale(0); opacity: 0; }
}
.gear { animation: gear 4s linear infinite; }
@keyframes gear { to { transform: rotate(360deg); } }

@media (prefers-reduced-motion: reduce) {
  .piece, .done, .gear { animation: none; }
}
</style>
