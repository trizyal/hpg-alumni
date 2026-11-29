<!-- SLIDE 1: INTRO-->
<div class="relative flex h-full flex-col justify-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  ></div>

  <div>
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-cyan-400"
    >
      &#10022; 01 // SYSTEM_HISTORY
    </div>
    <h2
      v-motion
      :initial="{ scale: 1.35, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 500 } }"
      class="text-3xl font-bold"
    >
      Who Even
      <span
        class="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
      >
        Am I ?
      </span>
    </h2>
  </div>

  <div class="grid grid-cols-3 items-stretch gap-4">
    <div
      v-click
      v-motion
      :initial="{ scale: 0.7, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1 }"
      class="border-y border-r border-l-4 border-cyan-400 border-slate-800 bg-slate-950/90 p-3.5"
    >
      <div class="font-mono text-xs font-bold text-cyan-400">
        01 // ENTER COMPUTER SCIENCE
      </div>
      <p class="mt-1 text-xs text-slate-300">
        Started with BSc Computer Science. Almost failed second year. Did a
        placement year at Honeywell in fire alarm systems. Came back to finish
        3rd year.
      </p>
    </div>
    <div
      v-click
      v-motion
      :initial="{ scale: 0.7, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1 }"
      class="border-y border-r border-l-4 border-fuchsia-500 border-slate-800 bg-slate-950/90 p-3.5"
    >
      <div class="font-mono text-xs font-bold text-fuchsia-400">
        02 // ENTER GRAPHICS
      </div>
      <p class="mt-1 text-xs text-slate-300">
        In 3 year finally found my stride. Did my project in Floating Point
        arithmetics and at the same time enjoyed the Graphics module to the
        point where I switched to MEng HPG.
      </p>
    </div>
    <div
      v-click
      v-motion
      :initial="{ scale: 0.7, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1 }"
      class="border-y border-r border-l-4 border-purple-400 border-slate-800 bg-slate-950/90 p-3.5"
    >
      <div class="font-mono text-xs font-bold text-purple-400">
        03 // ENTER HIGH PERFORMANCE GRAPHICS
      </div>
      <p class="mt-1 text-xs text-slate-300">
        Masters year was amazing. <i>Atleast visually.</i> And ended up
        developing a Game Engine and Game.
      </p>
    </div>
  </div>

  <!-- Appears last after the 3 cards -->
  <VideoSpotlight
    v-click
    v-motion
    :initial="{ scale: 0.9, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  />
</div>
