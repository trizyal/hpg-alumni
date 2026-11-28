<!-- SLIDE 5: THE JOY OF MAKING A GAME -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div
    v-motion
    :initial="{ scale: 0.5, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 700 } }"
    class="col-span-5 h-80"
  >
    <ShaderViewport sceneType="game" initialMode="shaded" />
  </div>
  <div class="col-span-7">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-teal-400"
    >
      &#10022; 05 // WHY_WE_BUILD
    </div>
    <h2 class="mb-4 text-3xl font-bold">
      The Joy of
      <span
        class="bg-gradient-to-r from-teal-300 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
        >Making a Game</span
      >
    </h2>
    <div class="space-y-4">
      <div
        v-click
        v-motion
        :initial="{ scale: 1.25, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-xl border border-cyan-500/40 bg-gradient-to-r from-cyan-950/50 via-slate-950 to-slate-950 p-4"
      >
        <h3 class="mb-1 text-base font-bold text-cyan-300">
          &#10022; Instant Visual Feedback
        </h3>
        <p class="text-xs leading-relaxed text-slate-300">
          Unlike backend systems where success is a green log line, in graphics
          programming a math equation turns into water caustics, volumetric fog,
          or holographic reflections right on screen.
        </p>
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 1.25, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-xl border border-fuchsia-500/40 bg-gradient-to-r from-fuchsia-950/50 via-slate-950 to-slate-950 p-4"
      >
        <h3 class="mb-1 text-base font-bold text-fuchsia-300">
          &#10022; The "2 AM Breakthrough"
        </h3>
        <p class="text-xs leading-relaxed text-slate-300">
          Fixing a single inverted normal or broken UV coordinate and suddenly
          watching an entire scene come alive is an unbeatable feeling.
        </p>
      </div>
    </div>
  </div>
</div>
