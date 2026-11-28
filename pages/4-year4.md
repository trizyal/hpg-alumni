<!-- SLIDE 4: RENDERING - RAYTRACING - FYP -->
<div class="grid grid-cols-12 gap-6 h-full items-center">
  <div v-motion :initial="{ scale: 0.55, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 600 } }" class="col-span-6">
    <div style="view-transition-name: section-tag" class="font-mono text-xs text-fuchsia-400 mb-1">&#10022; 04 // FINAL_YEAR_PROJECT</div>
    <h2 class="text-3xl font-bold mb-3">
      Rendering & <span class="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">Raytracing FYP</span>
    </h2>
    <p class="text-xs text-slate-300 mb-4">
      Building a raytracer from scratch taught me more about light transport and GPU architecture than any textbook.
    </p>
    <ul class="space-y-2 text-xs text-slate-200 font-mono">
      <li v-click class="p-2.5 rounded bg-cyan-950/40 border border-cyan-500/40"><span class="text-cyan-400">&#10022;</span> BVH Acceleration Structures (O(log N) traversal)</li>
      <li v-click class="p-2.5 rounded bg-fuchsia-950/40 border border-fuchsia-500/40"><span class="text-fuchsia-400">&#10022;</span> Path Tracing, Reflections & Soft Shadows</li>
      <li v-click class="p-2.5 rounded bg-purple-950/40 border border-purple-500/40"><span class="text-purple-400">&#10022;</span> Optimizing ray-triangle intersection & cache locality</li>
    </ul>
  </div>
  <div v-motion :initial="{ scale: 1.5, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 750 } }" class="col-span-6 h-80">
    <ShaderViewport sceneType="raytrace" initialMode="shaded" />
  </div>
</div>
