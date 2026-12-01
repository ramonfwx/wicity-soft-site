<template>
  <!-- Moldura de navegador para capturas de tela reais. Sem imagem, mostra um espaço reservado identificado. -->
  <div class="overflow-hidden rounded-card border border-line bg-white" :class="fill ? 'flex h-full flex-col' : ''">
    <div class="flex shrink-0 items-center gap-1.5 border-b border-line bg-snow px-4 py-2.5">
      <span class="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
      <span class="ml-3 truncate rounded-md border border-line bg-white px-3 py-0.5 font-mono text-[0.7rem] text-mute">{{ domain }}</span>
    </div>
    <div class="relative overflow-hidden" :class="fill ? 'aspect-[5/4] lg:aspect-auto lg:flex-1' : 'aspect-[5/4]'">
      <img v-if="src" data-img :src="withBase(src)" :alt="alt" :width="800" :height="640" :loading="eager ? 'eager' : 'lazy'" decoding="async" class="absolute left-0 top-[-3%] h-[106%] w-full object-cover object-top" />
      <div v-else class="absolute inset-0 grid place-items-center bg-snow-2 p-8 text-center">
        <div>
          <Lock :size="22" :stroke-width="1.75" class="mx-auto text-mute" />
          <p class="mt-3 text-[0.9rem] font-medium text-ink">Captura de tela pendente</p>
          <p class="mt-1 max-w-[30ch] text-[0.82rem] text-mute">Área restrita. A imagem será adicionada quando houver uma captura autorizada.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Lock } from 'lucide-vue-next'

// imagens em /public precisam do prefixo da publicação (ex.: GitHub Pages)
const baseURL = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const withBase = (p) => `${baseURL}${p}`

defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  domain: { type: String, required: true },
  eager: { type: Boolean, default: false },
  // ocupa a altura toda do pai (usado nas cenas empilhadas)
  fill: { type: Boolean, default: false }
})
</script>
