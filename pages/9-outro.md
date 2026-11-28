<!-- SLIDE 9: CONTACT ME -->
<div
  class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
/>
<div
  v-motion
  :initial="{ scale: 0.45, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 700, type: 'spring' } }"
  class="relative flex h-full flex-col items-center justify-center text-center"
>
  <!-- Decorative Holographic Glow Orb -->
  <div
    class="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-500/15 via-fuchsia-500/15 to-purple-500/15 blur-3xl"
  />

  <div
    style="view-transition-name: section-tag"
    class="mb-3 font-mono text-xs tracking-widest text-fuchsia-400 uppercase"
  >
    &#10022; 09 // TARGET_LOCKED &bull; Q&A
  </div>
  <h2
    class="mb-4 bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300 bg-clip-text text-5xl font-bold text-transparent"
  >
    Ask Me Anything!
  </h2>
  <p class="mb-8 max-w-md text-sm text-slate-300">
    Happy to review CVs, look at your FYP shaders, or chat about applying to
    studio roles.
  </p>
  <div class="relative z-10 flex gap-4 font-mono text-sm">
    <div
      class="rounded-xl border border-cyan-400/50 bg-black/80 px-5 py-3 transition hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
    >
      GitHub: <span class="text-cyan-400">github.com/yourhandle</span>
    </div>
    <div
      class="rounded-xl border border-fuchsia-400/50 bg-black/80 px-5 py-3 transition hover:shadow-[0_0_20px_rgba(255,42,133,0.3)]"
    >
      LinkedIn: <span class="text-fuchsia-400">/in/yourname</span>
    </div>
  </div>
</div>
