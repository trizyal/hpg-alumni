<!-- SLIDE 2: WHAT DO I DO? -->
<div class="grid grid-cols-12 gap-6 h-full items-center">
  <div class="col-span-7">
    <div style="view-transition-name: section-tag" class="font-mono text-xs text-cyan-400 mb-1">&#10022; 02 // SYSTEM_ROLE</div>
    <h2 v-motion :initial="{ scale: 1.35, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 500 } }" class="text-3xl font-bold mb-4">
      What Does a <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">Graphics Programmer</span> Do?
    </h2>
    <div class="space-y-3">
      <div v-click v-motion :initial="{ scale: 0.7, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3.5 rounded-xl bg-slate-950/90 border-l-4 border-cyan-400 border-y border-r border-slate-800">
        <div class="font-mono text-cyan-400 text-xs font-bold">01 // RENDER FEATURES & SHADERS</div>
        <p class="text-xs text-slate-300 mt-1">Lighting passes, PBR materials, shadows, and post-FX that define the game's visual identity.</p>
      </div>
      <div v-click v-motion :initial="{ scale: 0.7, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3.5 rounded-xl bg-slate-950/90 border-l-4 border-fuchsia-500 border-y border-r border-slate-800">
        <div class="font-mono text-fuchsia-400 text-xs font-bold">02 // FRAME BUDGET OPTIMIZATION</div>
        <p class="text-xs text-slate-300 mt-1">Profiling GPU bottlenecks in RenderDoc/PIX to hit a locked <strong class="text-cyan-300">16.6ms (60fps)</strong> or <strong class="text-fuchsia-300">8.3ms (120fps)</strong>.</p>
      </div>
      <div v-click v-motion :initial="{ scale: 0.7, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3.5 rounded-xl bg-slate-950/90 border-l-4 border-purple-400 border-y border-r border-slate-800">
        <div class="font-mono text-purple-400 text-xs font-bold">03 // TECH ART & ENGINE PIPELINES</div>
        <p class="text-xs text-slate-300 mt-1">Building tools so artists can push visual fidelity without melting console memory or GPU budgets.</p>
      </div>
    </div>
  </div>
  <div v-motion :initial="{ scale: 0.5, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 700 } }" class="col-span-5 h-80">
    <ShaderViewport sceneType="pipeline" initialMode="shaded" />
  </div>
</div>
