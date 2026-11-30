<!-- SLIDE 0: TITLE -->
<div class="relative grid h-full grid-cols-12 items-center gap-8">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div
    v-motion
    :initial="{ scale: 0.65, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 650, type: 'spring' } }"
    class="col-span-7"
  >
    <div
      style="view-transition-name: section-tag"
      class="mb-3 inline-flex items-center gap-2 border border-fuchsia-500/40 bg-fuchsia-500/10 px-2.5 py-1 font-mono text-xs tracking-widest text-fuchsia-400 uppercase"
    >
      <span
        >&#10022; 00 // HIGH PERFORMANCE GRAPHICS AND GAMES ENGINEERING</span
      >
    </div>
    <h1 class="mb-4 text-5xl leading-tight font-bold tracking-tight">
      From HPG to the
      <span
        class="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent"
      >
        Games Industry.
      </span>
    </h1>
    <div class="mb-5 space-y-2 text-slate-300">
      <p>&#10022; Hi, I'm Tej. I graduated in 2025.</p>
      <p>&#10022; Graphics Programmer at Red Kite Games.</p>
    </div>
    <!-- Cyber pixel wave accent strip -->
    <div class="mb-5 flex items-center gap-1 opacity-80">
      <span class="h-1.5 w-8 bg-cyan-400" />
      <span class="h-1.5 w-4 bg-fuchsia-500" />
      <span class="h-1.5 w-12 bg-purple-500" />
      <span class="h-1.5 w-3 bg-teal-400" />
      <span class="ml-2 font-mono text-xs text-fuchsia-400">
        // RENDER_THREAD
      </span>
      <span class="ml-2 font-mono text-xs text-teal-400"> ACTIVE </span>
    </div>
  </div>
  <div
    v-motion
    :initial="{ scale: 1.45, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 750 } }"
    class="col-span-5 h-80"
  >
    <ShaderViewport scene-type="cornell_box" class="h-80" />
  </div>
</div>
