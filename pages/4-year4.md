<!-- SLIDE 4: RENDERING - RAYTRACING - FYP -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div
    v-motion
    :initial="{ scale: 0.55, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 600 } }"
    class="col-span-6"
  >
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-fuchsia-400"
    >
      &#10022; 04 // FINAL_YEAR_PROJECT
    </div>
    <h2 class="mb-3 text-3xl font-bold">
      Rendering &
      <span
        class="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent"
        >Raytracing FYP</span
      >
    </h2>
    <p class="mb-4 text-xs text-slate-300">
      Building a raytracer from scratch taught me more about light transport and
      GPU architecture than any textbook.
    </p>
    <ul class="space-y-2 font-mono text-xs text-slate-200">
      <li
        v-click
        class="rounded border border-cyan-500/40 bg-cyan-950/40 p-2.5"
      >
        <span class="text-cyan-400">&#10022;</span> BVH Acceleration Structures
        (O(log N) traversal)
      </li>
      <li
        v-click
        class="rounded border border-fuchsia-500/40 bg-fuchsia-950/40 p-2.5"
      >
        <span class="text-fuchsia-400">&#10022;</span> Path Tracing, Reflections
        & Soft Shadows
      </li>
      <li
        v-click
        class="rounded border border-purple-500/40 bg-purple-950/40 p-2.5"
      >
        <span class="text-purple-400">&#10022;</span> Optimizing ray-triangle
        intersection & cache locality
      </li>
    </ul>
  </div>
  <div
    v-motion
    :initial="{ scale: 1.5, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 750 } }"
    class="col-span-6 h-80"
  >
    <ShaderViewport sceneType="raytrace" initialMode="shaded" />
  </div>
</div>
