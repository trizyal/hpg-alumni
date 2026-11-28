<!-- SLIDE 2: WHAT DO I DO? -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div class="col-span-7">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-cyan-400"
    >
      &#10022; 02 // SYSTEM_ROLE
    </div>
    <h2
      v-motion
      :initial="{ scale: 1.35, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 500 } }"
      class="mb-4 text-3xl font-bold"
    >
      What Does a
      <span
        class="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
        >Graphics Programmer</span
      >
      Do?
    </h2>
    <div class="space-y-3">
      <div
        v-click
        v-motion
        :initial="{ scale: 0.7, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-xl border-y border-r border-l-4 border-cyan-400 border-slate-800 bg-slate-950/90 p-3.5"
      >
        <div class="font-mono text-xs font-bold text-cyan-400">
          01 // RENDER FEATURES & SHADERS
        </div>
        <p class="mt-1 text-xs text-slate-300">
          Lighting passes, PBR materials, shadows, and post-FX that define the
          game's visual identity.
        </p>
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 0.7, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-xl border-y border-r border-l-4 border-fuchsia-500 border-slate-800 bg-slate-950/90 p-3.5"
      >
        <div class="font-mono text-xs font-bold text-fuchsia-400">
          02 // FRAME BUDGET OPTIMIZATION
        </div>
        <p class="mt-1 text-xs text-slate-300">
          Profiling GPU bottlenecks in RenderDoc/PIX to hit a locked
          <strong class="text-cyan-300">16.6ms (60fps)</strong> or
          <strong class="text-fuchsia-300">8.3ms (120fps)</strong>.
        </p>
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 0.7, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-xl border-y border-r border-l-4 border-purple-400 border-slate-800 bg-slate-950/90 p-3.5"
      >
        <div class="font-mono text-xs font-bold text-purple-400">
          03 // TECH ART & ENGINE PIPELINES
        </div>
        <p class="mt-1 text-xs text-slate-300">
          Building tools so artists can push visual fidelity without melting
          console memory or GPU budgets.
        </p>
      </div>
    </div>
  </div>
  <div
    v-motion
    :initial="{ scale: 0.5, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 700 } }"
    class="col-span-5 h-80"
  >
    <ShaderViewport sceneType="pipeline" initialMode="shaded" />
  </div>
</div>
