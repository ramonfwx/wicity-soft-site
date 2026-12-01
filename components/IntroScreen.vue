<template>
  <!-- Abertura do site: o nome se monta entre chaves de código e a tela se abre num círculo.
       A linha do tempo é toda em CSS, então começa junto com a página, sem esperar o JavaScript. -->
  <div v-if="show" ref="el" class="intro" aria-hidden="true" @click="skip">
    <div class="intro-grid"></div>
    <div class="intro-glow"></div>

    <div class="relative flex flex-col items-center px-4">
      <img class="intro-logo" :src="asset('/brand/logo-branco.svg')" alt="" width="220" height="129" />
      <div class="mt-5 flex items-center">
        <p class="intro-name">
          <span v-for="(c, i) in letters" :key="i" :style="{ '--i': i }" :class="i > 6 ? 'text-blue-400' : ''">{{ c === ' ' ? ' ' : c }}</span>
        </p>
      </div>
      <p class="intro-tag">Software sob medida</p>
      <span class="intro-dots"><i></i><i></i><i></i></span>
    </div>
  </div>
</template>

<script setup>
import { company } from '~/utils/site'

const asset = useAsset()
const letters = [...company.name]
const show = useState('intro-show', () => true)
const el = ref(null)
let fallback = null

// Só depois que as animações do topo terminam, tira a espera delas (para as próximas páginas)
const release = () => setTimeout(() => document.documentElement.classList.add('no-intro'), 3000)
const finish = () => {
  if (!show.value) return
  clearTimeout(fallback)
  show.value = false
  release()
}
const skip = () => {
  document.documentElement.classList.add('no-intro')
  clearTimeout(fallback)
  show.value = false
}

onMounted(() => {
  // toca em toda abertura do site; só não aparece se a pessoa pediu menos movimento
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return skip()
  const node = el.value
  if (!node || getComputedStyle(node).visibility === 'hidden') return finish()
  // a própria animação de saída avisa quando acabou
  node.addEventListener('animationend', (e) => e.animationName === 'intro-out' && finish())
  fallback = setTimeout(finish, 7000)
})
</script>

<style>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #0b1220;
  color: #fff;
  cursor: pointer;
  clip-path: circle(150% at 50% 50%);
  animation: intro-out 0.75s cubic-bezier(0.76, 0, 0.24, 1) 2.9s forwards;
}
@keyframes intro-out {
  99% { visibility: visible; }
  100% { clip-path: circle(0% at 50% 50%); visibility: hidden; }
}
html.no-intro .intro {
  display: none;
}
/* enquanto a abertura está na tela, as animações do topo esperam por ela */
html:not(.no-intro) {
  --intro: 3050ms;
}

.intro-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(circle at center, #000 0%, transparent 70%);
  mask-image: radial-gradient(circle at center, #000 0%, transparent 70%);
  animation: intro-zoom 3.1s ease-out forwards;
}
@keyframes intro-zoom {
  from { transform: scale(1.25); opacity: 0; }
  35% { opacity: 1; }
  to { transform: scale(1); opacity: 1; }
}
.intro-glow {
  position: absolute;
  width: min(900px, 160vw);
  aspect-ratio: 1;
  border-radius: 9999px;
  background: radial-gradient(closest-side, rgba(37, 99, 235, 0.5), transparent);
  animation: intro-glow 2.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes intro-glow {
  from { transform: scale(0.2); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.intro-logo {
  width: clamp(130px, 38vw, 230px);
  height: auto;
  animation: intro-logo 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
}
@keyframes intro-logo {
  from { opacity: 0; transform: scale(0.72) translateY(14px); clip-path: inset(0 100% 0 0); }
  to { opacity: 1; transform: none; clip-path: inset(0 0 0 0); }
}

.intro-name {
  display: flex;
  white-space: nowrap;
  font-size: clamp(1.7rem, 6vw, 3.4rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.1;
}
.intro-name span {
  display: inline-block;
  opacity: 0;
  animation: intro-letter 0.7s cubic-bezier(0.34, 1.4, 0.64, 1) forwards;
  animation-delay: calc(0.95s + var(--i) * 0.06s);
}
@keyframes intro-letter {
  from { opacity: 0; transform: translateY(0.6em) scale(0.4) rotate(-14deg); filter: blur(10px); }
  to { opacity: 1; transform: none; filter: none; }
}

/* as chaves nascem juntas no centro e se afastam, abrindo espaço para o nome */
.intro-brace {
  font-family: 'Geist Mono', ui-monospace, monospace;
  font-size: clamp(2.8rem, 11vw, 8rem);
  font-weight: 300;
  line-height: 1;
  color: #3b82f6;
  animation: intro-brace 0.9s cubic-bezier(0.76, 0, 0.24, 1) 0.15s both;
}
.intro-brace-l { margin-right: 0.12em; --from: 2.6em; }
.intro-brace-r { margin-left: 0.12em; --from: -2.6em; }
@media (max-width: 639px) {
  .intro-brace-l { --from: 2em; }
  .intro-brace-r { --from: -2em; }
}
@keyframes intro-brace {
  0% { opacity: 0; transform: translateX(var(--from)) scale(0.6); }
  35% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}

.intro-tag {
  margin-top: 0.9rem;
  font-family: 'Geist Mono', ui-monospace, monospace;
  font-size: clamp(0.7rem, 2.4vw, 0.9rem);
  text-transform: uppercase;
  color: #93c5fd;
  letter-spacing: 0.32em;
  animation: intro-tag 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1.8s both;
}
@keyframes intro-tag {
  from { opacity: 0; letter-spacing: 0.8em; }
  to { opacity: 1; letter-spacing: 0.32em; }
}
.intro-dots {
  display: flex;
  gap: 8px;
  margin-top: 1.6rem;
}
.intro-dots i {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background: #2563eb;
  animation: intro-dot 0.9s ease-in-out infinite;
}
.intro-dots i:nth-child(2) { animation-delay: 0.15s; }
.intro-dots i:nth-child(3) { animation-delay: 0.3s; }
@keyframes intro-dot {
  50% { transform: translateY(-7px); opacity: 0.45; }
}

@media (prefers-reduced-motion: reduce) {
  .intro { display: none; }
  html:not(.no-intro) { --intro: 0ms; }
}
</style>
