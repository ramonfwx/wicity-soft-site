<template>
  <!-- Chamada para a aba de projetos: um título e um botão bem evidente -->
  <section id="projetos" class="section relative overflow-hidden bg-snow">
    <ProjectIcons />
    <div class="container-site relative text-center">
      <p v-reveal class="eyebrow">Projetos</p>
      <h2 v-lines class="t-title mx-auto mt-4 max-w-[18ch] text-[clamp(1.75rem,5.4vw,4.2rem)]">Veja o que a gente já colocou no ar.</h2>
      <p v-reveal="100" class="mx-auto mt-3 max-w-[46ch] text-base text-mute sm:mt-5 sm:text-[1.1rem]">Conheça cada projeto, o que ele faz e para quem foi feito.</p>

      <div v-reveal="200" class="mt-7 flex justify-center sm:mt-14">
        <NuxtLink to="/projetos" class="cta group relative inline-flex items-center gap-3 rounded-full bg-brand py-2 pl-6 pr-2 text-[clamp(1rem,2.4vw,1.5rem)] sm:gap-4 sm:py-3 sm:pl-9 sm:pr-3 font-semibold text-white shadow-[0_24px_50px_-18px_rgba(37,99,235,0.75)] transition duration-300 hover:scale-[1.05] hover:bg-brand-hover">
          Conheça nossos projetos
          <span class="grid h-10 w-10 place-items-center rounded-full bg-white sm:h-14 sm:w-14 text-brand transition-transform duration-500 group-hover:rotate-[-45deg]">
            <ArrowRight :size="26" :stroke-width="2" />
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'
</script>

<style scoped>
/* anéis que se abrem em volta do botão, para ele chamar atenção */
.cta::before,
.cta::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 2px solid #2563eb;
  pointer-events: none;
  animation: ring 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
.cta::after {
  animation-delay: 1.3s;
}
@keyframes ring {
  from { transform: scale(1); opacity: 0.7; }
  to { transform: scale(1.18, 1.6); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .cta::before, .cta::after { animation: none; opacity: 0; }
}
</style>
