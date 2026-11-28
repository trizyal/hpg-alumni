<!-- SLIDE 6: GETTING A JOB FROM IT -->
<div class="grid grid-cols-12 gap-6 h-full items-center">
  <div class="col-span-7">
    <div style="view-transition-name: section-tag" class="font-mono text-xs text-cyan-400 mb-1">&#10022; 06 // ACCESS_GRANTED</div>
    <h2 class="text-3xl font-bold mb-4">
      Turning This Course Into a <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Studio Offer</span>
    </h2>
    <div class="space-y-2.5 text-xs">
      <div v-click v-motion :initial="{ scale: 0.75, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3.5 rounded-lg bg-slate-950/90 border-l-4 border-cyan-400 border-y border-r border-slate-800">
        <strong class="text-cyan-300">1. Your FYP & Custom C++ Demos Are Your Golden Ticket:</strong> Studios care way more about a small custom renderer with clean GitHub code than a drag-and-drop template game.
      </div>
      <div v-click v-motion :initial="{ scale: 0.75, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3.5 rounded-lg bg-slate-950/90 border-l-4 border-teal-400 border-y border-r border-slate-800">
        <strong class="text-teal-300">2. Show Frame-Time Telemetry:</strong> Include a README with RenderDoc captures and before/after GPU timings (<span class="font-mono text-fuchsia-400">24.2ms → 8.1ms</span>).
      </div>
      <div v-click v-motion :initial="{ scale: 0.75, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3.5 rounded-lg bg-slate-950/90 border-l-4 border-fuchsia-500 border-y border-r border-slate-800">
        <strong class="text-fuchsia-300">3. Nail C++ & 3D Math Basics:</strong> Dot/cross products, coordinate spaces, and memory ownership come up in almost every interview.
      </div>
    </div>
  </div>
  <div v-motion :initial="{ scale: 1.4, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 700 } }" class="col-span-5 h-80">
    <ShaderViewport sceneType="career" initialMode="shaded" />
  </div>
</div>
