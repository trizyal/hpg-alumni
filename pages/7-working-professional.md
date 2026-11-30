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
  class="mb-8 border-2 border-fuchsia-500/30 bg-zinc-950/40 p-3 font-mono text-[10px]"
>
  <div class="mb-1.5 flex justify-between text-slate-400">
    <span class="text-cyan-400">FRAME GPU: GRAPHICS // BUILD_DEVELOPMENT</span>
    <span class="text-fuchsia-400">12.3 ms (81 FPS)</span>
  </div>
  <div class="flex h-4 gap-1 overflow-hidden">
    <div
      class="flex w-2/22 items-center justify-center bg-purple-500 font-bold text-slate-950"
    >
      NANITE
    </div>
    <div
      class="flex w-2/22 items-center justify-center bg-fuchsia-500 font-bold text-slate-950"
    >
      LUMEN
    </div>
    <div
      class="flex w-3/22 items-center justify-center bg-teal-400 font-bold text-slate-950"
    >
      BASEPASS
    </div>
    <div
      class="flex w-7/22 items-center justify-center bg-cyan-400 font-bold text-slate-950"
    >
      SHADOW
    </div>
    <div
      class="flex w-2/22 items-center justify-center bg-yellow-400 font-bold text-slate-950"
    >
      LIGHTING
    </div>
    <div
      class="flex w-2/22 items-center justify-center bg-green-400 font-bold text-slate-950"
    >
      TRANSLUCENCY
    </div>
    <div
      class="flex w-4/22 items-center justify-center bg-pink-400 font-bold text-slate-950"
    >
      POST PROCESSING
    </div>
  </div>
</div>
<div class="grid grid-cols-3 gap-4 text-center">
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="border border-2 border-cyan-500/40 bg-cyan-950/40 p-4"
  >
    <h3 class="mb-1 text-sm font-bold text-cyan-300">It is Cool</h3>
    <p class="text-xs text-slate-200">
      <span class="text-xl text-cyan-400"> &bull;</span>
      Debugging lighting bugs while playing unreleased builds with your team.
    </p>
  </div>
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="border border-2 border-purple-500/40 bg-purple-950/40 p-4"
  >
    <h3 class="mb-1 text-sm font-bold text-purple-300">Gamers?</h3>
    <p class="text-xs text-slate-200">
      <span class="text-xl text-purple-400"> &bull;</span>
      Daily chats about SIGGRAPH papers, GPU hardware quirks, and shader tricks.
    </p>
  </div>
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="border border-2 border-fuchsia-500/40 bg-fuchsia-950/40 p-4"
  >
    <h3 class="mb-1 text-sm font-bold text-fuchsia-300">Artist Visions</h3>
    <p class="text-xs text-slate-200">
      <span class="text-xl text-fuchsia-400"> &bull;</span>
      Watching players react online to visual effects you personally engineered.
    </p>
  </div>
</div>
