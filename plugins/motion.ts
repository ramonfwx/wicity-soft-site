import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

// Base das animações de rolagem (mesma receita do portfólio): rolagem suave com Lenis
// sincronizada com o ScrollTrigger e a diretiva v-lines, que revela títulos linha por linha.
// Com "reduzir movimento" ativo, nada disso liga.
export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) {
    nuxtApp.vueApp.directive('lines', { getSSRProps: () => ({}) })
    return
  }

  gsap.registerPlugin(ScrollTrigger, SplitText)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!reduce) {
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -68 } })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
    // ao trocar de página, sem "deslizar" da posição antiga
    nuxtApp.hook('page:finish', () => {
      if (!location.hash) lenis.scrollTo(window.scrollY, { immediate: true })
      requestAnimationFrame(() => ScrollTrigger.refresh())
    })
  }
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  window.addEventListener('load', () => ScrollTrigger.refresh())

  const splits = new WeakMap<Element, SplitText>()
  nuxtApp.vueApp.directive('lines', {
    mounted(el: HTMLElement) {
      if (reduce) return
      document.fonts.ready.then(() => {
        if (!el.isConnected) return
        splits.set(
          el,
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 112,
                duration: 1.1,
                ease: 'expo.out',
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true }
              })
            }
          })
        )
      })
    },
    unmounted(el: HTMLElement) {
      splits.get(el)?.revert()
    },
    getSSRProps: () => ({})
  })
})
