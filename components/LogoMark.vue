<template>
  <!-- Marca animada: os blocos se encaixam e um brilho atravessa o desenho. Só formas, sem imagem. -->
  <svg viewBox="200 370 880 515" class="logo-mark" :class="{ 'lm-assemble': assemble, 'lm-glint': shine, 'lm-loop': loop }" :style="{ '--lm-delay': `${delay}s` }" role="img" aria-label="Wicity Soft">
    <defs>
      <clipPath :id="`${uid}-c`"><path :d="P1" /><path :d="P2" /><path :d="P3" /></clipPath>
      <linearGradient :id="`${uid}-g`" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" :stop-color="shineColor" stop-opacity="0" />
        <stop offset="0.5" :stop-color="shineColor" stop-opacity="0.95" />
        <stop offset="1" :stop-color="shineColor" stop-opacity="0" />
      </linearGradient>
    </defs>
    <g :fill="color">
      <path class="lm-p lm-p1" :d="P1" />
      <path class="lm-p lm-p2" :d="P2" />
      <path class="lm-p lm-p3" :d="P3" />
    </g>
    <g v-if="shine" :clip-path="`url(#${uid}-c)`">
      <g transform="skewX(-20)"><rect class="lm-beam" x="60" y="340" width="190" height="580" :fill="`url(#${uid}-g)`" /></g>
    </g>
  </svg>
</template>

<script setup>
const props = defineProps({
  color: { type: String, default: '#2563EB' },
  shineColor: { type: String, default: '#FFFFFF' },
  // os blocos entram de fora e se encaixam
  assemble: { type: Boolean, default: false },
  // brilho que passa pela marca
  shine: { type: Boolean, default: true },
  // repete o brilho de tempos em tempos
  loop: { type: Boolean, default: false },
  // espera antes de começar (segundos)
  delay: { type: Number, default: 0 }
})

const uid = `lm${useId().replace(/[^a-zA-Z0-9]/g, '')}`
const P1 = 'M876 385 H665 C643 385 623 396 607 411 L517 503 C503 516 482 516 467 504 L365 403 V583 C365 628 393 663 435 663 H550 C584 663 611 649 633 628 Z'
const P2 = 'M880 624 C868 604 850 590 824 590 H751 C714 590 687 603 661 623 L538 744 C660 722 773 687 880 624 Z'
const P3 = 'M795 482 C872 458 963 454 1014 476 C1064 497 1050 531 1021 567 C989 605 943 630 890 658 V855 L795 764 C777 747 758 747 741 762 L659 844 C642 861 625 868 602 868 H411 L483 797 L587 764 C495 782 400 803 322 803 C250 805 213 790 213 758 C213 721 275 670 359 621 L359 625 C310 658 264 702 264 730 C264 763 302 775 354 775 C470 775 618 747 706 720 C786 695 861 651 915 617 C959 587 993 550 993 520 C993 478 920 462 795 482 Z'
</script>

<style scoped>
.logo-mark {
  display: block;
  overflow: visible;
}
.lm-p {
  transform-box: fill-box;
  transform-origin: center;
}

/* encaixe: cada peça chega de um lado, com um leve giro */
.lm-assemble .lm-p {
  opacity: 0;
  animation: lm-in 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  animation-delay: calc(var(--lm-delay, 0s) + var(--o, 0s));
}
.lm-assemble .lm-p1 { --fx: -120px; --fy: -80px; --fr: -8deg; --o: 0s; }
.lm-assemble .lm-p2 { --fx: 130px; --fy: 40px; --fr: 10deg; --o: 0.18s; }
.lm-assemble .lm-p3 { --fx: -40px; --fy: 130px; --fr: 4deg; --o: 0.34s; }
@keyframes lm-in {
  from { opacity: 0; transform: translate(var(--fx), var(--fy)) rotate(var(--fr)) scale(0.85); }
  to { opacity: 1; transform: none; }
}

/* brilho: uma faixa inclinada atravessa a marca da esquerda para a direita */
.lm-beam {
  transform: translateX(-120px);
  opacity: 0;
}
.lm-glint .lm-beam {
  animation: lm-beam 1.25s cubic-bezier(0.45, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--lm-delay, 0s) + 1.1s);
}
.lm-glint.lm-loop .lm-beam {
  animation: lm-beam-loop 6s cubic-bezier(0.45, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--lm-delay, 0s) + 1.5s);
}
@keyframes lm-beam {
  0% { transform: translateX(-120px); opacity: 0; }
  12% { opacity: 1; }
  100% { transform: translateX(1100px); opacity: 1; }
}
@keyframes lm-beam-loop {
  0% { transform: translateX(-120px); opacity: 0; }
  3% { opacity: 1; }
  22% { transform: translateX(1100px); opacity: 1; }
  23%, 100% { transform: translateX(1100px); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .lm-assemble .lm-p { animation: none; opacity: 1; }
  .lm-beam { animation: none !important; opacity: 0; }
}
</style>
