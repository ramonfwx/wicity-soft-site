<template>
  <!-- Palavra que troca de tempos em tempos: as letras embaralham e se resolvem da esquerda para a direita -->
  <span class="inline-grid justify-items-start whitespace-nowrap align-baseline">
    <!-- reserva a largura da palavra mais longa, para o texto não "pular" -->
    <span v-for="w in words" :key="w" class="invisible [grid-area:1/1]" aria-hidden="true">{{ w }}</span>
    <span class="[grid-area:1/1]" aria-hidden="true"><span v-for="(c, i) in chars" :key="i" :class="c.done ? '' : 'text-white/60'">{{ c.v }}</span><span class="type-caret"></span></span>
  </span>
</template>

<script setup>
const props = defineProps({
  words: { type: Array, required: true },
  hold: { type: Number, default: 2600 }
})

const toChars = (w) => [...w].map((v) => ({ v, done: true }))
const chars = ref(toChars(props.words[0]))
const pool = 'abcdefghijklmnopqrstuvwxyz'
let timer = null
let raf = 0

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let index = 0

  const morph = (next) => {
    const start = performance.now()
    const length = Math.max(next.length, chars.value.length)
    let last = 0
    const frame = (now) => {
      const t = now - start
      // troca as letras a cada ~45ms, para dar para ler o embaralhado
      if (now - last > 45) {
        last = now
        const out = []
        for (let i = 0; i < length; i++) {
          if (t > 180 + i * 65) {
            if (next[i]) out.push({ v: next[i], done: true })
          } else out.push({ v: pool[Math.floor(Math.random() * pool.length)], done: false })
        }
        chars.value = out
      }
      if (t < 260 + length * 65) raf = requestAnimationFrame(frame)
      else {
        chars.value = toChars(next)
        schedule()
      }
    }
    raf = requestAnimationFrame(frame)
  }

  const schedule = () => {
    timer = setTimeout(() => {
      index = (index + 1) % props.words.length
      morph(props.words[index])
    }, props.hold)
  }
  schedule()
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  cancelAnimationFrame(raf)
})
</script>
