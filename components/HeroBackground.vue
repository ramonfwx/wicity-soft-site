<template>
  <!-- Fundo do topo: grade que acende perto do cursor, feixes de luz correndo pelas linhas e brilho azul suave -->
  <div ref="root" class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div class="glow glow-a"></div>
    <div class="glow glow-b"></div>

    <div class="grid-base absolute inset-0"></div>
    <div class="grid-light absolute inset-0"></div>

    <!-- feixes: cada um anda sobre uma linha da grade -->
    <span v-for="(b, i) in horizontal" :key="`h${i}`" class="beam beam-h" :style="{ top: `${b.line * 56}px`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }"></span>
    <span v-for="(b, i) in vertical" :key="`v${i}`" class="beam beam-v" :style="{ left: `${b.line * 56}px`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }"></span>

    <!-- esmaece a base para emendar na próxima faixa -->
    <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night to-transparent"></div>
  </div>
</template>

<script setup>
const horizontal = [
  { line: 3, delay: 0, dur: 7 },
  { line: 7, delay: 2.6, dur: 9 },
  { line: 11, delay: 4.8, dur: 8 }
]
const vertical = [
  { line: 3, delay: 1.4, dur: 8 },
  { line: 13, delay: 3.6, dur: 10 },
  { line: 20, delay: 0.6, dur: 9 }
]
const root = ref(null)

onMounted(() => {
  const el = root.value
  const host = el.parentElement
  const move = (e) => {
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  host.addEventListener('pointermove', move, { passive: true })
  onBeforeUnmount(() => host.removeEventListener('pointermove', move))
})
</script>

<style scoped>
.grid-base,
.grid-light {
  background-size: 56px 56px;
}
.grid-base {
  background-image:
    linear-gradient(to right, rgba(148, 163, 184, 0.11) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.11) 1px, transparent 1px);
  -webkit-mask-image: radial-gradient(ellipse 85% 80% at 55% 35%, #000 25%, transparent 100%);
  mask-image: radial-gradient(ellipse 85% 80% at 55% 35%, #000 25%, transparent 100%);
}
.grid-light {
  background-image:
    linear-gradient(to right, rgba(96, 165, 250, 0.7) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(96, 165, 250, 0.7) 1px, transparent 1px);
  -webkit-mask-image: radial-gradient(260px circle at var(--mx, 68%) var(--my, 30%), #000, transparent 75%);
  mask-image: radial-gradient(260px circle at var(--mx, 68%) var(--my, 30%), #000, transparent 75%);
}

.glow {
  position: absolute;
  border-radius: 9999px;
}
.glow-a {
  width: 900px;
  height: 900px;
  top: -380px;
  right: -220px;
  background: radial-gradient(closest-side, rgba(37, 99, 235, 0.42), transparent);
  animation: drift-a 14s ease-in-out infinite alternate;
}
.glow-b {
  width: 760px;
  height: 760px;
  bottom: -420px;
  left: -220px;
  background: radial-gradient(closest-side, rgba(29, 78, 216, 0.34), transparent);
  animation: drift-b 17s ease-in-out infinite alternate;
}
@keyframes drift-a {
  to { transform: translate(-160px, 90px) scale(1.12); }
}
@keyframes drift-b {
  to { transform: translate(200px, -90px) scale(1.15); }
}

.beam {
  position: absolute;
  opacity: 0;
}
.beam-h {
  left: 0;
  width: 220px;
  height: 1px;
  background: linear-gradient(to right, transparent, #60a5fa, #fff);
  animation: run-h linear infinite;
}
.beam-v {
  top: 0;
  width: 1px;
  height: 180px;
  background: linear-gradient(to bottom, transparent, #60a5fa, #fff);
  animation: run-v linear infinite;
}
@keyframes run-h {
  0% { transform: translateX(-240px); opacity: 0; }
  8%, 55% { opacity: 0.9; }
  65%, 100% { transform: translateX(110vw); opacity: 0; }
}
@keyframes run-v {
  0% { transform: translateY(-200px); opacity: 0; }
  8%, 50% { opacity: 0.8; }
  62%, 100% { transform: translateY(900px); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .glow, .beam { animation: none; }
}
</style>
