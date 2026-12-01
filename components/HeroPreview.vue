<template>
  <!-- Interface ilustrativa "viva": troca de tela sozinha. Sem dados reais, só formas e rótulos genéricos. -->
  <div ref="root" class="relative" aria-hidden="true">
    <div class="overflow-hidden rounded-card border border-night-line bg-night-800 shadow-2xl shadow-black/40">
      <div class="flex items-center gap-1.5 border-b border-night-line px-4 py-3">
        <span class="h-2.5 w-2.5 rounded-full bg-slate-600"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-slate-600"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-slate-600"></span>
        <span class="relative ml-4 h-5 w-40 max-w-[40%] overflow-hidden rounded bg-night-line">
          <span :key="view" class="load-bar absolute inset-y-0 left-0 bg-brand/40"></span>
        </span>
      </div>

      <div class="grid sm:grid-cols-[10rem_1fr]">
        <div class="hidden border-r border-night-line p-4 sm:block">
          <div class="h-4 w-20 rounded bg-slate-500"></div>
          <ul class="relative mt-6 space-y-1">
            <!-- destaque que desliza entre os itens do menu -->
            <li class="absolute inset-x-0 h-[34px] rounded-lg bg-brand/15 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" :style="{ transform: `translateY(${view * 38}px)` }"></li>
            <li v-for="(v, i) in views" :key="v.name" class="relative flex h-[34px] items-center px-3 text-[0.78rem] transition-colors duration-300" :class="view === i ? 'font-medium text-blue-300' : 'text-mute-dark'">{{ v.name }}</li>
          </ul>
        </div>

        <div class="p-3 sm:p-5">
          <div class="flex items-center justify-between">
            <p :key="`t${view}`" class="swap text-[0.9rem] font-medium text-white">{{ current.name }}</p>
            <span class="btn-pulse h-7 w-20 rounded-lg bg-brand"></span>
          </div>

          <div class="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
            <div v-for="(l, i) in current.cards" :key="`${view}-${l}`" class="swap rounded-lg border border-night-line p-2 sm:p-3" :style="{ animationDelay: `${i * 90}ms` }">
              <p class="text-[0.7rem] text-mute-dark">{{ l }}</p>
              <div class="skeleton mt-3 h-4 rounded" :style="{ width: `${current.widths[i]}%` }"></div>
              <div class="mt-2 h-1.5 overflow-hidden rounded bg-night-line"><div class="grow-x h-full rounded bg-brand" :style="{ width: `${current.widths[(i + 1) % 3]}%` }"></div></div>
            </div>
          </div>

          <!-- gráfico: linha que se desenha ou barras que sobem, conforme a tela -->
          <div class="mt-2 h-[78px] rounded-lg border border-night-line p-2 sm:mt-3 sm:h-[122px] sm:p-3">
            <svg v-if="current.chart === 'line'" :key="`l${view}`" viewBox="0 0 600 120" class="h-full w-full overflow-visible" preserveAspectRatio="none">
              <g stroke="#1E293B" stroke-width="1"><path d="M0 20H600M0 60H600M0 100H600" /></g>
              <path class="area" :d="`${current.path} V120 H0Z`" fill="#2563EB" fill-opacity="0.14" />
              <path class="draw" :d="current.path" pathLength="1" fill="none" stroke="#3B82F6" stroke-width="2" />
            </svg>
            <div v-else :key="`b${view}`" class="flex h-full items-end gap-2">
              <span v-for="(h, i) in current.bars" :key="i" class="grow-y flex-1 rounded-sm bg-brand" :style="{ height: `${h}%`, opacity: 0.4 + (i % 4) * 0.18, animationDelay: `${i * 60}ms` }"></span>
            </div>
          </div>

          <div class="mt-2 divide-y divide-night-line sm:mt-3 rounded-lg border border-night-line">
            <div v-for="(row, i) in rows" :key="i" class="flex items-center gap-3 px-3 py-1.5 last:hidden sm:py-2.5 sm:last:flex">
              <span class="h-2 w-2 rounded-full transition-colors duration-500" :class="row === 0 ? 'bg-brand' : row === 1 ? 'live-dot bg-blue-300' : 'bg-slate-600'"></span>
              <span class="h-1.5 rounded bg-night-line transition-all duration-700" :style="{ width: `${52 - i * 8 - (view % 2) * 7}%` }"></span>
              <span :key="`${i}-${row}`" class="swap ml-auto rounded border px-2 py-0.5 text-[0.65rem]" :class="row === 0 ? 'border-brand/50 text-blue-300' : 'border-night-line text-mute-dark'">{{ statuses[row] }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- aviso que aparece quando uma tarefa é concluída -->
    <Transition name="toast">
      <div v-if="toast" class="absolute -bottom-4 -left-2 flex items-center gap-2 rounded-xl border border-night-line bg-night px-3 py-2 sm:-bottom-5 sm:gap-3 sm:px-4 sm:py-3 shadow-xl shadow-black/40 sm:-left-8">
        <span class="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Check :size="16" :stroke-width="2.5" /></span>
        <span class="text-[0.8rem] text-white">Tarefa concluída<span class="block text-[0.68rem] text-mute-dark">Atualizado automaticamente</span></span>
      </div>
    </Transition>

    <div class="float-chip absolute -right-2 -top-4 hidden items-center gap-2 rounded-full border border-night-line bg-night px-3 py-1.5 text-[0.72rem] text-slate-300 sm:flex">
      <Workflow :size="14" :stroke-width="1.75" class="text-brand" />Integração ativa
    </div>
  </div>
</template>

<script setup>
import { Check, Workflow } from 'lucide-vue-next'

const views = [
  { name: 'Visão geral', cards: ['Registros', 'Usuários', 'Tarefas'], widths: [42, 56, 34], chart: 'line', path: 'M0 92 C60 88 90 70 140 74 S230 40 290 48 S390 78 450 42 S550 22 600 30' },
  { name: 'Cadastros', cards: ['Clientes', 'Produtos', 'Equipe'], widths: [60, 38, 50], chart: 'bars', bars: [38, 55, 46, 72, 60, 84, 52, 68, 90, 74] },
  { name: 'Processos', cards: ['Abertos', 'Em fila', 'Prontos'], widths: [30, 48, 62], chart: 'line', path: 'M0 100 C70 96 100 52 170 60 S270 96 340 70 S440 18 510 34 S570 24 600 12' },
  { name: 'Relatórios', cards: ['Mensal', 'Semanal', 'Diário'], widths: [52, 44, 58], chart: 'bars', bars: [70, 48, 82, 58, 40, 76, 94, 62, 80, 56] }
]
const statuses = ['Concluído', 'Em andamento', 'Pendente']

const view = ref(0)
const rows = ref([0, 1, 2])
const toast = ref(false)
const current = computed(() => views[view.value])
const root = ref(null)
let timers = []

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let visible = true
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(root.value)

  // troca de tela
  timers.push(setInterval(() => visible && (view.value = (view.value + 1) % views.length), 3800))
  // as tarefas avançam: pendente → em andamento → concluído
  let step = 0
  timers.push(
    setInterval(() => {
      if (!visible) return
      step++
      rows.value = rows.value.map((s, i) => (i === step % 3 ? (s + 2) % 3 : s))
      if (rows.value[step % 3] === 0) {
        toast.value = true
        timers.push(setTimeout(() => (toast.value = false), 2200))
      }
    }, 1900)
  )
  onBeforeUnmount(() => io.disconnect())
})

onBeforeUnmount(() => timers.forEach((t) => (clearInterval(t), clearTimeout(t))))
</script>

<style scoped>
.swap { animation: swap 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes swap { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

.draw { stroke-dasharray: 1; animation: draw 1.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.area { animation: fade 1.4s ease 0.4s both; }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }

.grow-y { transform-origin: bottom; animation: grow-y 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes grow-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.grow-x { transform-origin: left; animation: grow-x 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both; }
@keyframes grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }

.load-bar { animation: load 3.8s linear both; }
@keyframes load { from { width: 0; } to { width: 100%; } }

.skeleton { background: linear-gradient(100deg, #94a3b8 35%, #e2e8f0 50%, #94a3b8 65%) 0 0 / 250% 100%; animation: shine 2.4s linear infinite; }
@keyframes shine { from { background-position: 150% 0; } to { background-position: -100% 0; } }

.btn-pulse { animation: btn-pulse 3.8s ease-out infinite; }
@keyframes btn-pulse { 0%, 70% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.55); } 90%, 100% { box-shadow: 0 0 0 10px rgba(37, 99, 235, 0); } }

.live-dot { animation: live 1.1s ease-in-out infinite; }
@keyframes live { 50% { opacity: 0.3; } }

.float-chip { animation: float 4.5s ease-in-out infinite; }
@keyframes float { 50% { transform: translateY(-7px); } }

.toast-enter-active, .toast-leave-active { transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px) scale(0.96); }

@media (prefers-reduced-motion: reduce) {
  .swap, .draw, .area, .grow-x, .grow-y, .load-bar, .skeleton, .btn-pulse, .live-dot, .float-chip { animation: none; }
}
</style>
