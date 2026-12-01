<template>
  <!-- Faixa de soluções: um sinal percorre a linha e acende uma solução de cada vez -->
  <div ref="root" class="border-t border-night-line bg-night py-6 sm:py-12" aria-label="O que desenvolvemos">
    <div class="container-site">
      <ul class="relative grid grid-cols-3 gap-y-4 sm:gap-y-9 lg:grid-cols-6">
        <!-- trilho com o sinal (desktop) -->
        <li class="pointer-events-none absolute left-[8.33%] right-[8.33%] top-7 hidden h-px bg-night-line lg:block" aria-hidden="true">
          <span class="absolute left-0 top-0 h-px bg-brand transition-all duration-700 ease-out" :style="{ width: `${(active / (items.length - 1)) * 100}%` }"></span>
          <span class="absolute -top-[3px] -ml-1 h-[7px] w-[7px] rounded-full bg-white shadow-[0_0_14px_4px_rgba(37,99,235,0.9)] transition-all duration-700 ease-out" :style="{ left: `${(active / (items.length - 1)) * 100}%` }"></span>
        </li>

        <li v-for="(s, i) in items" :key="s.label" class="relative flex flex-col items-center text-center" @pointerenter="pick(i)" @pointerleave="paused = false">
          <span class="grid h-11 w-11 place-items-center rounded-xl border sm:h-14 sm:w-14 sm:rounded-2xl transition-all duration-500" :class="active === i ? '-translate-y-1.5 scale-110 border-brand bg-brand text-white shadow-[0_16px_30px_-10px_rgba(37,99,235,0.8)]' : 'border-night-line bg-night-800 text-slate-400'">
            <component :is="s.icon" :size="23" :stroke-width="1.75" />
          </span>
          <span class="mt-1.5 px-1 text-[0.74rem] leading-tight sm:mt-3 transition-colors duration-500 sm:text-[0.9rem]" :class="active === i ? 'text-white' : 'text-mute-dark'">{{ s.label }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ChartNoAxesCombined, Code2, PanelsTopLeft, Smartphone, Workflow, Zap } from 'lucide-vue-next'

const items = [
  { label: 'Sistemas', icon: Code2 },
  { label: 'Plataformas web', icon: PanelsTopLeft },
  { label: 'Aplicativos', icon: Smartphone },
  { label: 'Integrações', icon: Workflow },
  { label: 'Automações', icon: Zap },
  { label: 'Dashboards', icon: ChartNoAxesCombined }
]
const active = ref(0)
const paused = ref(false)
let timer = null

const pick = (i) => {
  paused.value = true
  active.value = i
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => !paused.value && (active.value = (active.value + 1) % items.length), 1500)
})
onBeforeUnmount(() => clearInterval(timer))
</script>
