<!-- SLIDE 1: WHO AM I? -->
<div class="grid grid-cols-12 gap-8 h-full items-center relative">
  <div v-motion :initial="{ scale: 0.65, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 650, type: 'spring' } }" class="col-span-7">
    <div style="view-transition-name: section-tag" class="inline-flex items-center font-mono text-xs tracking-widest text-fuchsia-400 uppercase mb-3 gap-2 px-2.5 py-1 rounded border border-fuchsia-500/40 bg-fuchsia-500/10">
      <span>&#10022; 01 //
      HIGH PERFORMANCE GRAPHICS AND GAMES ENGINEERING</span>
    </div>
    <h1 class="text-5xl font-bold tracking-tight leading-tight mb-4">
      From HPG to the
      <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-purple-400">
        Games Industry.
      </span>
    </h1>
    <p class="text-slate-300 text-base mb-5">
      Hi, I'm <strong class="text-white">Tej</strong>  now a Graphics Programmer at <strong class="text-cyan-300">Red Kite Games</strong>.
    </p>
    <!-- Cyber pixel wave accent strip -->
    <div class="flex items-center gap-1 mb-5 opacity-80">
      <span class="h-1.5 w-8 bg-cyan-400 rounded-sm" />
      <span class="h-1.5 w-4 bg-fuchsia-500 rounded-sm" />
      <span class="h-1.5 w-12 bg-purple-500 rounded-sm" />
      <span class="h-1.5 w-3 bg-teal-400 rounded-sm" />
      <span class="text-fuchsia-400 text-xs font-mono ml-2">&#10022; RENDER_ONLINE</span>
    </div>
    <div class="flex gap-2.5 font-mono text-xs">
      <span class="px-3 py-1.5 rounded bg-cyan-950/60 border border-cyan-400/50 text-cyan-300">C++ / HLSL / GLSL</span>
      <span class="px-3 py-1.5 rounded bg-fuchsia-950/60 border border-fuchsia-400/50 text-fuchsia-300">DX12 / Vulkan</span>
      <span class="px-3 py-1.5 rounded bg-purple-950/60 border border-purple-400/50 text-purple-300">Real-Time Raytracing</span>
    </div>
  </div>
  <div v-motion :initial="{ scale: 1.45, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 750 } }" class="col-span-5 h-80">
    <ShaderViewport sceneType="hero" initialMode="shaded" />
  </div>
</div>
