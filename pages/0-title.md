---
layout: cyber-split
---

<div
  v-motion
  :initial="{ scale: 0.65, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 650, type: 'spring' } }"
>
  <div
    style="view-transition-name: section-tag"
    class="mb-3 inline-flex items-center gap-2 border border-fuchsia-500/40 bg-fuchsia-500/10 px-2.5 py-1 font-mono text-xs tracking-widest text-fuchsia-400 uppercase"
  >
    <span>&#10022; 00 // HIGH PERFORMANCE GRAPHICS AND GAMES ENGINEERING</span>
  </div>

  <h1 class="mb-4 text-5xl leading-tight font-bold tracking-tight">
    From HPG to the <span class="cyber-grad">Games Industry.</span>
  </h1>

  <div class="mb-5 space-y-2 text-slate-300">
    <p>&#10022; Hi, I'm Tej. I graduated in 2025.</p>
    <p>&#10022; Graphics Programmer at Red Kite Games.</p>
  </div>

  <div class="mb-5 flex items-center gap-1 opacity-80">
    <span class="h-1.5 w-8 bg-cyan-400" />
    <span class="h-1.5 w-4 bg-fuchsia-500" />
    <span class="h-1.5 w-12 bg-purple-500" />
    <span class="h-1.5 w-3 bg-teal-400" />
    <span class="ml-2 font-mono text-xs text-fuchsia-400">// RENDER_THREAD</span>
    <span class="ml-2 font-mono text-xs text-teal-400">ACTIVE</span>
  </div>
</div>

::right::

<div
  v-motion
  :initial="{ scale: 1.45, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 750 } }"
  class="h-80 w-full"
>
  <ShaderViewport scene-type="cornell_box" class="h-80" />
</div>