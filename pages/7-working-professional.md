<!-- SLIDE 7: HOW FUN THE JOB IS -->
<div style="view-transition-name: section-tag" class="font-mono text-xs text-fuchsia-400 mb-1">&#10022; 07 // STUDIO_LIFE</div>
<h2 v-motion :initial="{ scale: 1.3, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="text-3xl font-bold mb-4">
  How Fun Is the <span class="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400">Industry Actually?</span>
</h2>
<div v-motion :initial="{ scale: 0.8, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="mb-5 p-3 rounded-xl bg-black/90 border border-fuchsia-500/30 font-mono text-[10px]">
  <div class="flex justify-between text-slate-400 mb-1.5">
    <span class="text-cyan-400">FRAME 4092 // STUDIO_BUILD_DEBUG</span>
    <span class="text-fuchsia-400">11.4 ms (87 FPS)</span>
  </div>
  <div class="flex gap-1 h-4 rounded overflow-hidden">
    <div class="w-1/5 bg-cyan-400 flex items-center justify-center text-slate-950 font-bold">SHADOWS</div>
    <div class="w-2/5 bg-purple-500 flex items-center justify-center text-white font-bold">G-BUFFER + PBR</div>
    <div class="w-1/5 bg-fuchsia-500 flex items-center justify-center text-white font-bold">VOLUMETRICS</div>
    <div class="w-1/5 bg-teal-400 flex items-center justify-center text-slate-950 font-bold">POST-FX</div>
  </div>
</div>
<div class="grid grid-cols-3 gap-4 text-center">
  <div v-click v-motion :initial="{ scale: 0.6, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-4 rounded-xl bg-slate-950 border border-cyan-500/40">
    <div class="text-2xl mb-1.5">🎮</div>
    <h3 class="font-bold text-sm text-cyan-300 mb-1">Playtests Are Work</h3>
    <p class="text-xs text-slate-400">Debugging lighting bugs while playing unreleased builds with your team.</p>
  </div>
  <div v-click v-motion :initial="{ scale: 0.6, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-4 rounded-xl bg-slate-950 border border-purple-500/40">
    <div class="text-2xl mb-1.5">🧠</div>
    <h3 class="font-bold text-sm text-purple-300 mb-1">Surrounded by Nerds</h3>
    <p class="text-xs text-slate-400">Daily chats about SIGGRAPH papers, GPU hardware quirks, and shader tricks.</p>
  </div>
  <div v-click v-motion :initial="{ scale: 0.6, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-4 rounded-xl bg-slate-950 border border-fuchsia-500/40">
    <div class="text-2xl mb-1.5">🚀</div>
    <h3 class="font-bold text-sm text-fuchsia-300 mb-1">Seeing Credits Roll</h3>
    <p class="text-xs text-slate-400">Watching players react online to visual effects you personally engineered.</p>
  </div>
</div>
