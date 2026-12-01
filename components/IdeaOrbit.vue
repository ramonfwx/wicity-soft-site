<template>
  <!-- Ícone animado "da ideia à solução": a lâmpada acende e o que vira software gira em volta -->
  <div class="relative mx-auto aspect-square w-full max-w-[200px] sm:max-w-[320px]" aria-hidden="true">
    <div class="absolute inset-0 rounded-full border border-white/25"></div>
    <div class="absolute inset-[16%] rounded-full border border-dashed border-white/35 spin-slow"></div>

    <span v-for="n in 2" :key="n" class="wave absolute inset-[31%] rounded-full border-2 border-white/60" :style="{ animationDelay: `${n * 1.2}s` }"></span>

    <div class="absolute inset-[31%] grid place-items-center rounded-full bg-white text-brand shadow-[0_0_60px_rgba(255,255,255,0.45)]">
      <Lightbulb class="bulb h-1/2 w-1/2" :stroke-width="1.6" />
    </div>

    <!-- satélites: o anel gira e cada ícone gira ao contrário, para ficar em pé -->
    <div class="orbit absolute inset-0">
      <div v-for="(icon, i) in satellites" :key="i" class="absolute inset-0" :style="{ transform: `rotate(${i * 90}deg)` }">
        <span class="absolute left-1/2 top-0 -ml-6 -mt-6 block h-12 w-12" :style="{ transform: `rotate(${-i * 90}deg)` }">
          <span class="counter grid h-full w-full place-items-center rounded-2xl bg-night text-white shadow-lg shadow-night/40">
            <component :is="icon" :size="22" :stroke-width="1.75" />
          </span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Code2, Lightbulb, Rocket, Smartphone, Workflow } from 'lucide-vue-next'

const satellites = [Code2, Smartphone, Rocket, Workflow]
</script>

<style scoped>
.orbit { animation: spin 18s linear infinite; }
.counter { animation: spin 18s linear infinite reverse; }
.spin-slow { animation: spin 30s linear infinite reverse; }
@keyframes spin { to { transform: rotate(360deg); } }

.wave { animation: wave 2.4s ease-out infinite; }
@keyframes wave {
  from { transform: scale(1); opacity: 0.8; }
  to { transform: scale(2.1); opacity: 0; }
}

.bulb { animation: bulb 2.4s ease-in-out infinite; }
@keyframes bulb {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0 rgba(37, 99, 235, 0)); }
  50% { transform: scale(1.12) rotate(-6deg); filter: drop-shadow(0 0 8px rgba(37, 99, 235, 0.7)); }
}

@media (prefers-reduced-motion: reduce) {
  .orbit, .counter, .spin-slow, .wave, .bulb { animation: none; }
  .wave { opacity: 0; }
}
</style>
