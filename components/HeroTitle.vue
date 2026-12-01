<template>
  <!-- Título do topo: entra letra por letra, e a última palavra fica trocando -->
  <h1 class="t-display" :aria-label="`${lines.join(' ')} ${words[0]}`">
    <span v-for="(line, l) in rows" :key="l" class="block" aria-hidden="true">
      <template v-for="(word, w) in line" :key="w">
        <span class="inline-block whitespace-nowrap"><span v-for="(c, i) in word" :key="i" class="char" :style="{ '--d': `${c.d}ms` }">{{ c.v }}</span></span>{{ ' ' }}
      </template>
      <span v-if="l === rows.length - 1" class="char text-brand" :style="{ '--d': `${total}ms` }"><ScrambleWord :words="words" /></span>
    </span>
  </h1>
</template>

<script setup>
const lines = ['Software sob medida', 'para ideias que', 'precisam']
const words = ['acontecer.', 'funcionar.', 'dar certo.', 'crescer.', 'evoluir.']

let n = 0
const rows = lines.map((line) => line.split(' ').map((word) => [...word].map((v) => ({ v, d: 220 + n++ * 24 }))))
const total = 220 + n * 24
</script>
