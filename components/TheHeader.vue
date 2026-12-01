<template>
  <!-- Barra flutuante: uma cápsula solta do topo, por cima do conteúdo -->
  <header class="fade-in pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 sm:pt-4" :class="hidden && !open ? '-translate-y-[130%]' : 'translate-y-0'" @focusin="hidden = false">
    <div
      class="pointer-events-auto mx-auto max-w-[1160px] border border-line bg-white/95 backdrop-blur-xl transition-all duration-300"
      :class="[
        open ? 'rounded-[28px]' : 'rounded-full',
        scrolled || open ? 'shadow-[0_18px_40px_-18px_rgba(2,6,23,0.45)]' : 'shadow-[0_10px_30px_-20px_rgba(2,6,23,0.6)]'
      ]"
    >
      <div class="flex h-[60px] items-center justify-between pl-6 pr-2.5">
        <NuxtLink to="/" class="flex items-center gap-2.5 text-[1.1rem] font-semibold tracking-tight text-ink" :aria-label="`${company.name}, página inicial`" @click="open = false">
          <img :src="asset('/brand/logo-azul.svg')" alt="" width="42" height="25" class="h-[25px] w-auto" />{{ company.name }}
        </NuxtLink>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="Principal">
          <NuxtLink v-for="l in nav" :key="l.to" :to="l.to" class="rounded-full px-4 py-2 text-[0.9rem] text-slate-600 transition-colors duration-200 hover:bg-snow-2 hover:text-ink">{{ l.label }}</NuxtLink>
          <NuxtLink to="/contato" class="btn-primary ml-3 !min-h-[40px] !rounded-full !px-5 !py-2 !text-[0.88rem]">Iniciar projeto</NuxtLink>
        </nav>

        <button type="button" class="grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden" :aria-expanded="open" aria-controls="menu-mobile" aria-label="Abrir menu" @click="open = !open">
          <X v-if="open" :size="22" :stroke-width="1.75" />
          <Menu v-else :size="22" :stroke-width="1.75" />
        </button>
      </div>

      <nav v-show="open" id="menu-mobile" class="px-5 pb-5 lg:hidden" aria-label="Principal (celular)">
        <NuxtLink v-for="l in nav" :key="l.to" :to="l.to" class="flex min-h-[52px] items-center border-t border-line text-lg font-medium text-ink" @click="open = false">{{ l.label }}</NuxtLink>
        <NuxtLink to="/contato" class="btn-primary mt-4 w-full !rounded-full" @click="open = false">Iniciar projeto</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { Menu, X } from 'lucide-vue-next'
import { company, nav } from '~/utils/site'

const asset = useAsset()
const open = ref(false)
const scrolled = ref(false)
const hidden = ref(false)

onMounted(() => {
  let last = window.scrollY
  const onScroll = () => {
    const y = window.scrollY
    scrolled.value = y > 8
    // some ao descer, volta ao subir; perto do topo fica sempre visível
    if (y < 120) hidden.value = false
    else if (Math.abs(y - last) > 6) hidden.value = y > last
    if (Math.abs(y - last) > 6) last = y
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>
