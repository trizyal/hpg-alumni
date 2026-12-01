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
<div class="grid grid-cols-3 gap-4 text-center text-xs">
  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="border-2 border-cyan-500/40 bg-cyan-950/40 p-4"
  >
    <h3 class="mb-1 text-sm font-bold text-cyan-300">Cool</h3>
    <!-- cool -->
    <div class="space-y-1.5 text-slate-200">
      <div>
        <span class="text-cyan-400">&bull;</span>
        Often bleeding edge while performance still being an important factor.
      </div>
      <div>
        <span class="text-cyan-400">&bull;</span>
        People you work with are people with
        <span class="text-cyan-400">CREDITS</span>.
      </div>
      <div>
        <span class="text-cyan-400">&bull;</span>
        You make games for a living.
      </div>
      <div>
        <span class="text-cyan-400">&bull;</span>
        No Web Development.
      </div>
    </div>
  </div>

  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="border-2 border-purple-500/40 bg-purple-950/40 p-4"
  >
    <h3 class="mb-1 text-sm font-bold text-purple-300">Meritocratic</h3>
    <!-- gamers -->
    <div class="space-y-1.5 text-slate-200">
      <div>
        <span class="text-purple-400">&bull;</span>
        Once you are hired, you are your own self.
      </div>
      <div>
        <span class="text-purple-400">&bull;</span>
        Everyone is eager to learn from everyone, as a result there is no social
        heirarchy.
      </div>
      <div>
        <span class="text-purple-400">&bull;</span>
        As a Graphics Programmer, my opinion on GPU is taken into account very
        seriously.
      </div>
    </div>
  </div>

  <div
    v-click
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="border-2 border-fuchsia-500/40 bg-fuchsia-950/40 p-4"
  >
    <h3 class="mb-1 text-sm font-bold text-fuchsia-300">Artists</h3>
    <!-- artists -->
    <div class="space-y-1.5 text-slate-200">
      <div>
        <span class="text-fuchsia-400">&bull;</span>
        You get artist friends.
      </div>
      <div>
        <span class="text-fuchsia-400">&bull;</span>
        They will ask you to do fun stuff.
      </div>
      <div>
        <span class="text-fuchsia-400">&bull;</span>
        They make you feel smart and useless at the same time.
      </div>
    </div>
  </div>
</div>

<ImageSpotlight
  v-click="4"
  v-motion
  :initial="{ scale: 0.9, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  src="unreal_load.jpg"
  aspect="portrait"
  label="01 // UNREAL_LOADTIME"
/>
