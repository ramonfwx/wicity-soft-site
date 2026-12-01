<template>
  <!-- Vitrine: um projeto grande por vez. Setas, teclado, arrastar no celular e troca automática. -->
  <section
    class="relative overflow-hidden bg-night text-white"
    aria-roledescription="carrossel"
    aria-label="Projetos"
    tabindex="0"
    @keydown.left="go(-1)"
    @keydown.right="go(1)"
    @pointerenter="hover = true"
    @pointerleave="hover = false"
    @focusin="focused = true"
    @focusout="focused = false"
    @touchstart.passive="touchStart"
    @touchend.passive="touchEnd"
  >
    <!-- nome gigante ao fundo, que troca junto -->
    <Transition name="ghost" mode="out-in">
      <p :key="index" class="ghost pointer-events-none absolute inset-x-0 top-6 select-none whitespace-nowrap text-center text-[clamp(4rem,15vw,13rem)] font-semibold leading-none tracking-[-0.06em]" aria-hidden="true">{{ current.name }}</p>
    </Transition>

    <div class="container-site relative pb-8 pt-5 md:pb-16 md:pt-20">
      <h1 class="eyebrow !text-blue-400">Nossos projetos</h1>

      <div class="mt-4 grid items-center gap-5 sm:mt-8 sm:gap-10 lg:min-h-[470px] lg:grid-cols-12 lg:gap-14">
        <div class="order-2 lg:order-1 lg:col-span-5" aria-live="polite">
          <Transition :name="direction > 0 ? 'text-next' : 'text-prev'" mode="out-in">
            <div :key="index">
              <p class="line font-mono text-[0.75rem] uppercase tracking-[0.1em] text-blue-300">{{ current.category }}</p>
              <h2 class="line t-display mt-2 text-[clamp(1.85rem,5vw,4.2rem)] sm:mt-4" style="--l: 1">{{ current.name }}</h2>
              <p class="line mt-2 max-w-[44ch] text-base text-mute-dark sm:mt-5 sm:text-[1.1rem]" style="--l: 2">{{ current.summary }}</p>
              <div class="line mt-5 flex flex-wrap gap-2.5 sm:mt-9 sm:gap-3" style="--l: 3">
                <NuxtLink :to="`/projetos/${current.slug}`" class="btn-primary sm:!px-7 sm:!py-4 sm:!text-base">Ver informações <ArrowRight :size="19" :stroke-width="1.75" class="arrow" /></NuxtLink>
                <a :href="current.href" target="_blank" rel="noopener" class="btn-outline-dark">Visitar site <ArrowUpRight :size="17" :stroke-width="1.75" /></a>
              </div>
            </div>
          </Transition>
        </div>

        <div class="order-1 [perspective:1600px] lg:order-2 lg:col-span-7">
          <Transition :name="direction > 0 ? 'shot-next' : 'shot-prev'" mode="out-in">
            <NuxtLink :key="index" :to="`/projetos/${current.slug}`" class="group block" :aria-label="`Ver informações do ${current.name}`">
              <div class="shot shadow-[0_50px_90px_-40px_rgba(37,99,235,0.6)] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <BrowserFrame :src="current.image" :alt="`Captura de tela do ${current.name}`" :domain="current.domain" eager />
              </div>
            </NuxtLink>
          </Transition>
        </div>
      </div>

      <!-- seletor: setas e nomes com barra de tempo -->
      <div class="mt-6 flex items-center gap-3 sm:mt-12 md:gap-6">
        <button type="button" class="nav-btn" aria-label="Projeto anterior" @click="go(-1)"><ArrowLeft :size="20" :stroke-width="1.75" /></button>
        <ol class="grid flex-1 gap-3" :style="{ gridTemplateColumns: `repeat(${projects.length}, minmax(0, 1fr))` }">
          <li v-for="(p, i) in projects" :key="p.slug">
            <button type="button" class="block min-h-[44px] w-full text-left" :aria-current="index === i ? 'true' : undefined" :aria-label="p.name" @click="select(i)">
              <span class="relative block h-[3px] overflow-hidden rounded bg-night-line">
                <span v-if="index === i" :key="`bar-${cycle}`" class="timer absolute inset-0 origin-left bg-brand" :class="{ 'is-auto': auto, 'is-paused': hover || focused }" @animationend="go(1)"></span>
              </span>
              <span class="mt-3 hidden text-[0.88rem] transition-colors sm:block" :class="index === i ? 'text-white' : 'text-mute-dark'">{{ p.name }}</span>
            </button>
          </li>
        </ol>
        <button type="button" class="nav-btn" aria-label="Próximo projeto" @click="go(1)"><ArrowRight :size="20" :stroke-width="1.75" /></button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { projects } from '~/utils/site'

const index = ref(0)
const direction = ref(1)
const cycle = ref(0)
const hover = ref(false)
const focused = ref(false)
const auto = ref(false)
const current = computed(() => projects[index.value])

const go = (step) => {
  direction.value = step
  index.value = (index.value + step + projects.length) % projects.length
  cycle.value++
}
const select = (i) => {
  if (i === index.value) return
  direction.value = i > index.value ? 1 : -1
  index.value = i
  cycle.value++
}

let startX = 0
const touchStart = (e) => (startX = e.changedTouches[0].clientX)
const touchEnd = (e) => {
  const dx = e.changedTouches[0].clientX - startX
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
}

onMounted(() => {
  auto.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>

<style scoped>
.nav-btn {
  @apply grid h-12 w-12 shrink-0 place-items-center rounded-full border border-night-line text-white transition duration-200 hover:border-brand hover:bg-brand;
}

/* a barra do projeto atual enche; quando termina, passa para o próximo */
.timer.is-auto {
  transform: scaleX(0);
  animation: timer 7s linear forwards;
}
.timer.is-paused {
  animation-play-state: paused;
}
@keyframes timer {
  to { transform: scaleX(1); }
}

.ghost {
  -webkit-text-stroke: 1px rgba(148, 163, 184, 0.14);
  color: transparent;
}
.ghost-enter-active, .ghost-leave-active { transition: opacity 0.45s ease, transform 0.45s ease; }
.ghost-enter-from { opacity: 0; transform: translateX(80px); }
.ghost-leave-to { opacity: 0; transform: translateX(-80px); }

/* a tela gira para fora de um lado e a próxima entra pelo outro */
.shot-next-enter-active, .shot-prev-enter-active { transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
.shot-next-leave-active, .shot-prev-leave-active { transition: opacity 0.32s ease, transform 0.32s ease; }
.shot-next-enter-from, .shot-prev-leave-to { opacity: 0; transform: translateX(140px) rotateY(-24deg) scale(0.92); }
.shot-prev-enter-from, .shot-next-leave-to { opacity: 0; transform: translateX(-140px) rotateY(24deg) scale(0.92); }

/* o texto entra linha por linha */
.line { animation: line-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(var(--l, 0) * 90ms); }
@keyframes line-in { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
.text-next-leave-active, .text-prev-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.text-next-leave-to, .text-prev-leave-to { opacity: 0; transform: translateY(-14px); }

/* a imagem cabe na altura da vitrine */
.shot :deep(.aspect-\[5\/4\]) { aspect-ratio: 16 / 11; }

@media (prefers-reduced-motion: reduce) {
  .line { animation: none; }
}
</style>
