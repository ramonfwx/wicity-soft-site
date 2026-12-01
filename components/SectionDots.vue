<template>
  <!-- Marcador lateral: mostra em que parte da página você está e leva a cada uma -->
  <nav aria-label="Seções da página" class="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
    <ul class="flex flex-col gap-3 rounded-full border border-white/10 bg-night/70 px-2 py-3 backdrop-blur">
      <li v-for="(s, i) in sections" :key="s.id" class="relative flex justify-center">
        <a :href="`#${s.id}`" :aria-label="s.label" :aria-current="active === i ? 'true' : undefined" class="group grid h-4 w-4 place-items-center">
          <span class="w-[6px] rounded-full transition-all duration-500" :class="active === i ? 'h-4 bg-brand' : 'h-[6px] bg-slate-500 group-hover:bg-white'"></span>
          <span class="pointer-events-none absolute right-8 whitespace-nowrap rounded-full bg-night px-3 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{{ s.label }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
const props = defineProps({ sections: { type: Array, required: true } })
const active = ref(0)

onMounted(() => {
  const update = () => {
    const mid = window.innerHeight * 0.5
    props.sections.forEach((s, i) => {
      const el = document.getElementById(s.id)
      if (el && el.getBoundingClientRect().top <= mid) active.value = i
    })
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', update))
})
</script>
