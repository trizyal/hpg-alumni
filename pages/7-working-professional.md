<!-- SLIDE 7: HOW FUN THE JOB IS -->
<div
  class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
/>
<div
  style="view-transition-name: section-tag"
  class="mb-1 font-mono text-xs text-fuchsia-400"
>
  &#10022; 07 // STUDIO_LIFE
</div>
<h2
  v-motion
  :initial="{ scale: 1.3, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1 }"
  class="mb-4 text-3xl font-bold"
>
  How Fun Is the
  <span
    class="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
    >Industry Actually?</span
  >
</h2>
<div
  v-motion
  :initial="{ scale: 0.8, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1 }"
  class="mb-5 rounded-xl border border-fuchsia-500/30 bg-black/90 p-3 font-mono text-[10px]"
>
  <div class="mb-1.5 flex justify-between text-slate-400">
    <span class="text-cyan-400">FRAME 4092 // STUDIO_BUILD_DEBUG</span>
    <span class="text-fuchsia-400">11.4 ms (87 FPS)</span>
  </div>
  <div class="flex h-4 gap-1 overflow-hidden rounded">
    <div
      class="flex w-1/5 items-center justify-center bg-cyan-400 font-bold text-slate-950"
    >
      SHADOWS
    </div>
    <div
      class="flex w-2/5 items-center justify-center bg-purple-500 font-bold text-white"
    >
      G-BUFFER + PBR
    </div>
    <div
      class="flex w-1/5 items-center justify-center bg-fuchsia-500 font-bold text-white"
    >
      VOLUMETRICS
    </div>
    <div
      class="flex w-1/5 items-center justify-center bg-teal-400 font-bold text-slate-950"
    >
      POST-FX
    </div>
  </div>
</div>
<div class="grid grid-cols-3 gap-4 text-center">
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="rounded-xl border border-cyan-500/40 bg-slate-950 p-4"
  >
    <div class="mb-1.5 text-2xl">🎮</div>
    <h3 class="mb-1 text-sm font-bold text-cyan-300">Playtests Are Work</h3>
    <p class="text-xs text-slate-400">
      Debugging lighting bugs while playing unreleased builds with your team.
    </p>
  </div>
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="rounded-xl border border-purple-500/40 bg-slate-950 p-4"
  >
    <div class="mb-1.5 text-2xl">🧠</div>
    <h3 class="mb-1 text-sm font-bold text-purple-300">Surrounded by Nerds</h3>
    <p class="text-xs text-slate-400">
      Daily chats about SIGGRAPH papers, GPU hardware quirks, and shader tricks.
    </p>
  </div>
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="rounded-xl border border-fuchsia-500/40 bg-slate-950 p-4"
  >
    <div class="mb-1.5 text-2xl">🚀</div>
    <h3 class="mb-1 text-sm font-bold text-fuchsia-300">Seeing Credits Roll</h3>
    <p class="text-xs text-slate-400">
      Watching players react online to visual effects you personally engineered.
    </p>
  </div>
</div>
