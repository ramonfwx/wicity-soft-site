<template>
  <div>
    <SectionDots :sections="dots" />

    <!-- Hero escuro -->
    <section id="inicio" ref="hero" class="relative overflow-hidden bg-night text-white">
      <HeroBackground />
      <div class="container-site relative grid items-center gap-9 pb-10 pt-8 sm:gap-14 sm:pb-[88px] sm:pt-16 md:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-[120px]">
        <div data-hero-text class="lg:col-span-6">
          <HeroTitle class="text-[clamp(1.95rem,4vw,3.65rem)]" />
          <p class="rise mt-4 max-w-[46ch] text-base text-mute-dark sm:mt-7 sm:text-[1.1rem]" style="--d: 900ms">
            Criamos sistemas, plataformas e soluções digitais pensadas para o jeito que sua empresa trabalha.
          </p>
          <div class="rise mt-6 flex flex-wrap gap-2.5 sm:mt-9 sm:gap-3 [&>a]:w-full sm:[&>a]:w-auto" style="--d: 1050ms">
            <NuxtLink to="/contato" class="btn-primary">Conversar sobre meu projeto <ArrowRight :size="18" :stroke-width="1.75" class="arrow" /></NuxtLink>
            <NuxtLink to="/projetos" class="btn-outline-dark">Ver projetos</NuxtLink>
          </div>
        </div>

        <div class="rise-scale [perspective:1400px] lg:col-span-6" style="--d: 500ms">
          <div data-hero-preview class="[transform-style:preserve-3d]"><HeroPreview /></div>
          <p class="mt-3 hidden text-right font-mono sm:block text-[0.68rem] text-slate-500">Ilustração de interface</p>
        </div>
      </div>
    </section>

    <SolutionsFlow />

    <ProjectsTeaser />

    <!-- Frase guiada pela rolagem -->
    <PhraseBand />

    <!-- Soluções -->
    <section id="solucoes" class="section bg-white">
      <div class="container-site">
        <SectionHeading center eyebrow="Soluções" title="O que a gente desenvolve para a sua empresa." text="Cada solução parte de um problema real do seu dia a dia, explicado em linguagem simples." />
        <div class="mt-7 sm:mt-14"><ServicesGrid /></div>
      </div>
    </section>

    <!-- Processo (escuro) -->
    <section id="processo" class="section bg-night text-white">
      <div class="container-site">
        <SectionHeading dark eyebrow="Processo" title="Como um projeto acontece." text="Quatro etapas, com você acompanhando cada uma." />
        <div class="mt-8 sm:mt-16"><ProcessTimeline /></div>
      </div>
    </section>

    <!-- Diferenciais -->
    <section id="diferenciais" class="section bg-snow">
      <div class="container-site grid gap-5 sm:gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <SectionHeading eyebrow="Diferenciais" title="Do jeito que o seu negócio precisa." />
          <FitBlocks />
        </div>
        <ul class="lg:col-span-7">
          <li v-for="(d, i) in differentials" :key="d.title" v-reveal="i * 50" class="grid grid-cols-[2rem_1fr] gap-4 border-t border-line py-3 first:border-t-0 first:pt-0 sm:py-6">
            <Check :size="20" :stroke-width="2" class="mt-1 text-brand" />
            <div>
              <h3 class="font-semibold tracking-tight">{{ d.title }}</h3>
              <p class="mt-1 text-[0.95rem] text-mute">{{ d.text }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <FinalCta />
  </div>
</template>

<script setup>
import { gsap } from 'gsap'
import { ArrowRight, Check } from 'lucide-vue-next'
import { differentials } from '~/utils/site'

useHead({
  title: 'Software sob medida para ideias que precisam acontecer',
  meta: [{ name: 'description', content: 'Criamos sistemas, plataformas e soluções digitais sob medida: projetos web, aplicações, integrações, automações e dashboards.' }]
})

const dots = [
  { id: 'inicio', label: 'Início' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'solucoes', label: 'Soluções' },
  { id: 'processo', label: 'Processo' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'chamada', label: 'Contato' }
]

const hero = ref(null)
useScrollScene(hero, (el, wide) => {
  const preview = el.querySelector('[data-hero-preview]')
  const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
  if (!wide) return
  // a interface começa inclinada e se endireita; o texto sobe mais devagar e some
  gsap.fromTo(preview, { rotateX: 9, rotateY: -11, scale: 0.96 }, { rotateX: 0, rotateY: 0, scale: 1.04, y: 70, ease: 'none', scrollTrigger: { ...st, end: '70% top' } })
  gsap.to(el.querySelector('[data-hero-text]'), { y: -70, opacity: 0.15, ease: 'none', scrollTrigger: { ...st } })
})
</script>
