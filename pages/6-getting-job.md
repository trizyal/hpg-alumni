<!-- SLIDE 6: GETTING A JOB FROM IT -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div class="col-span-7">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-cyan-400"
    >
      &#10022; 06 // ACCESS_GRANTED
    </div>
    <h2 class="mb-4 text-3xl font-bold">
      Turning This Course Into a
      <span
        class="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
        >Studio Offer</span
      >
    </h2>
    <div class="space-y-2.5 text-xs">
      <div
        v-click
        v-motion
        :initial="{ scale: 0.75, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border-y border-r border-l-4 border-cyan-400 border-slate-800 bg-slate-950/90 p-3.5"
      >
        <strong class="text-cyan-300"
          >1. Your FYP & Custom C++ Demos Are Your Golden Ticket:</strong
        >
        Studios care way more about a small custom renderer with clean GitHub
        code than a drag-and-drop template game.
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 0.75, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border-y border-r border-l-4 border-slate-800 border-teal-400 bg-slate-950/90 p-3.5"
      >
        <strong class="text-teal-300">2. Show Frame-Time Telemetry:</strong>
        Include a README with RenderDoc captures and before/after GPU timings
        (<span class="font-mono text-fuchsia-400">24.2ms → 8.1ms</span>).
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 0.75, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border-y border-r border-l-4 border-fuchsia-500 border-slate-800 bg-slate-950/90 p-3.5"
      >
        <strong class="text-fuchsia-300">3. Nail C++ & 3D Math Basics:</strong>
        Dot/cross products, coordinate spaces, and memory ownership come up in
        almost every interview.
      </div>
    </div>
  </div>
  <div
    v-motion
    :initial="{ scale: 1.4, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 700 } }"
    class="col-span-5 h-80"
  >
    <ShaderViewport sceneType="career" initialMode="shaded" />
  </div>
</div>
