<!-- SLIDE 3: EXPERIENCE IN 3RD & 4TH YEARS -->
<div style="view-transition-name: section-tag" class="font-mono text-xs text-fuchsia-400 mb-1">&#10022; 03 // SKILL_TREE_UNLOCKED</div>
<h2 v-motion :initial="{ scale: 0.6, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="text-3xl font-bold mb-4">
  3rd & 4th Year: <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-400">Where Everything Clicked</span>
</h2>
<div v-motion :initial="{ scaleX: 0.3, opacity: 0 }" :enter="{ scaleX: 1, opacity: 1, transition: { duration: 600 } }" class="mb-5 p-3 rounded-xl bg-black/80 border border-purple-500/30 flex items-center justify-between font-mono text-xs">
  <span class="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/50">LOCAL SPACE</span>
  <span class="text-fuchsia-400">──[ Model ]──▶</span>
  <span class="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-400/50">WORLD SPACE</span>
  <span class="text-cyan-400">──[ View ]──▶</span>
  <span class="px-2.5 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-400/50">CLIP SPACE</span>
  <span class="text-teal-400">──[ Raster ]──▶</span>
  <span class="px-2.5 py-1 rounded bg-teal-500/20 text-teal-300 border border-teal-400/50">SCREEN PIXELS</span>
</div>
<div class="grid grid-cols-2 gap-5">
  <div v-click v-motion :initial="{ scale: 1.3, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-5 rounded-xl bg-gradient-to-br from-cyan-950/40 to-slate-950 border border-cyan-500/40">
    <span class="font-mono text-xs text-cyan-400">LEVEL 03 &bull; FOUNDATIONS</span>
    <h3 class="font-bold text-lg mt-1 mb-2 text-white">OpenGL, Linear Algebra & C++ Memory</h3>
    <p class="text-xs text-slate-300 leading-relaxed">Going from "how do I draw a triangle?" to mastering MVP matrices, manual memory management, and cache-friendly data layouts.</p>
  </div>
  <div v-click v-motion :initial="{ scale: 1.3, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-5 rounded-xl bg-gradient-to-br from-fuchsia-950/40 to-slate-950 border border-fuchsia-500/40">
    <span class="font-mono text-xs text-fuchsia-400">LEVEL 04 (MSc) &bull; HIGH PERFORMANCE</span>
    <h3 class="font-bold text-lg mt-1 mb-2 text-white">Modern APIs, Parallelism & Profiling</h3>
    <p class="text-xs text-slate-300 leading-relaxed">Multithreading, Vulkan/DX12 command buffers, RenderDoc frame captures, and engineering engines under strict 60fps constraints.</p>
  </div>
</div>
