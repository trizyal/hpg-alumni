<!-- SLIDE 9: CONTACT ME -->
<div v-motion :initial="{ scale: 0.45, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { duration: 700, type: 'spring' } }" class="flex flex-col items-center justify-center h-full text-center relative">
  <!-- Decorative Holographic Glow Orb -->
  <div class="pointer-events-none absolute w-72 h-72 rounded-full bg-gradient-to-tr from-cyan-500/15 via-fuchsia-500/15 to-purple-500/15 blur-3xl" />

  <div style="view-transition-name: section-tag" class="font-mono text-xs tracking-widest text-fuchsia-400 uppercase mb-3">&#10022; 09 // TARGET_LOCKED &bull; Q&A</div>
  <h2 class="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300">
    Ask Me Anything!
  </h2>
  <p class="text-slate-300 max-w-md mb-8 text-sm">
    Happy to review CVs, look at your FYP shaders, or chat about applying to studio roles.
  </p>
  <div class="flex gap-4 font-mono text-sm relative z-10">
    <div class="px-5 py-3 rounded-xl bg-black/80 border border-cyan-400/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition">
      GitHub: <span class="text-cyan-400">github.com/yourhandle</span>
    </div>
    <div class="px-5 py-3 rounded-xl bg-black/80 border border-fuchsia-400/50 hover:shadow-[0_0_20px_rgba(255,42,133,0.3)] transition">
      LinkedIn: <span class="text-fuchsia-400">/in/yourname</span>
    </div>
  </div>
</div>
