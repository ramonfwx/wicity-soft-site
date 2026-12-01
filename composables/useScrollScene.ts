import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Ref } from 'vue'

// Cria as animações de rolagem de um componente e desfaz tudo quando ele sai da tela.
// Só roda quando a pessoa não pediu para reduzir movimento.
export function useScrollScene(root: Ref<HTMLElement | null>, build: (el: HTMLElement, wide: boolean) => void) {
  let mm: gsap.MatchMedia | null = null
  onMounted(() => {
    const el = root.value
    if (!el) return
    gsap.registerPlugin(ScrollTrigger)
    mm = gsap.matchMedia()
    mm.add(
      { wide: '(min-width: 1024px)', ok: '(prefers-reduced-motion: no-preference)' },
      (ctx) => {
        if (ctx.conditions?.ok) build(el, Boolean(ctx.conditions.wide))
      },
      el
    )
  })
  onBeforeUnmount(() => mm?.revert())
}
