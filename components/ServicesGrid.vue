<template>
  <ul class="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
    <li v-for="(s, i) in items" :key="s.title" v-reveal="(i % 3) * 110">
      <div class="card-lift spot group relative grid h-full grid-cols-[2.75rem_1fr] content-start gap-x-3.5 overflow-hidden p-4 sm:block sm:p-7" @pointermove="move">
        <span class="relative row-span-2 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand transition duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
          <component :is="icons[s.icon]" :size="22" :stroke-width="1.75" />
        </span>
        <h3 class="relative text-base sm:mt-6 sm:text-[1.15rem] font-semibold tracking-tight">{{ s.title }}</h3>
        <p class="relative mt-0.5 text-[0.87rem] leading-snug text-mute sm:mt-2 sm:text-[0.95rem] sm:leading-relaxed">{{ s.text }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { ChartNoAxesCombined, Code2, PanelsTopLeft, ShieldCheck, Smartphone, Workflow } from 'lucide-vue-next'
import { services } from '~/utils/site'

defineProps({ items: { type: Array, default: () => services } })
const icons = { Code2, PanelsTopLeft, Smartphone, Workflow, ChartNoAxesCombined, ShieldCheck }

// luz azul que acompanha o cursor dentro do cartão
const move = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
</script>

<style scoped>
.spot::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), rgba(37, 99, 235, 0.1), transparent 65%);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.spot:hover::before {
  opacity: 1;
}
</style>
