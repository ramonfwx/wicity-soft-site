<template>
  <!-- Fechamento: azul sólido, sem degradê. O bloco se abre até a largura toda ao rolar -->
  <section id="chamada" ref="root">
    <div data-block class="bg-brand text-white">
      <div class="container-site section">
        <div class="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <h2 v-lines class="t-display max-w-[18ch] text-[clamp(1.75rem,5.4vw,4.4rem)]">Vamos transformar sua ideia em uma solução real?</h2>
            <p v-reveal="150" class="mt-3 max-w-[48ch] text-base text-blue-100 sm:mt-6 sm:text-[1.1rem]">Conte o que você precisa. Respondemos com clareza sobre como podemos ajudar.</p>
            <div v-reveal="250" class="mt-6 sm:mt-9">
              <NuxtLink to="/contato" class="btn-white w-full sm:w-auto">Conversar sobre meu projeto <ArrowRight :size="18" :stroke-width="1.75" class="arrow" /></NuxtLink>
            </div>
          </div>
          <div v-reveal="200" class="px-6 py-2 sm:py-4 lg:col-span-5">
            <IdeaOrbit />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { gsap } from 'gsap'
import { ArrowRight } from 'lucide-vue-next'

const root = ref(null)

useScrollScene(root, (el) => {
  gsap.fromTo(el.querySelector('[data-block]'), { clipPath: 'inset(8% 5% 0% 5% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true } })
})
</script>
