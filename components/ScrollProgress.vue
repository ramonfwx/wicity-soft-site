<template>
  <!-- Barra fina no topo mostrando o quanto da página já foi lido -->
  <div class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]" aria-hidden="true">
    <div ref="bar" class="h-full origin-left scale-x-0 bg-brand"></div>
  </div>
</template>

<script setup>
const bar = ref(null)

onMounted(() => {
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (bar.value) bar.value.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', update))
})
</script>
