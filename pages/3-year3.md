<!-- SLIDE 3: EXPERIENCE IN 3RD & 4TH YEARS -->
<div class="relative h-full">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div
    style="view-transition-name: section-tag"
    class="mb-1 font-mono text-xs text-cyan-400"
  >
    &#10022; 03 // SYSTEM_EDUCATION
  </div>
  <h2
    v-motion
    :initial="{ scale: 0.6, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="mb-4 text-3xl font-bold"
  >
    3rd & 4th Year:
    <span
      class="bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent"
      >Where Everything Clicked</span
    >
  </h2>
  <div
    v-motion
    :initial="{ scaleX: 0.3, opacity: 0 }"
    :enter="{ scaleX: 1, opacity: 1, transition: { duration: 600 } }"
    class="mb-5 flex items-center justify-between border border-fuchsia-500/30 bg-zinc-950/40 p-3 font-mono text-xs"
  >
    <span
      class="border border-cyan-400/50 bg-cyan-500/20 px-2 py-1 text-cyan-300"
      >LOCAL SPACE</span
    >
    <span class="text-fuchsia-400">x [ Model ] =</span>
    <span
      class="border border-purple-400/50 bg-purple-500/20 px-2 py-1 text-purple-300"
      >WORLD SPACE</span
    >
    <span class="text-cyan-400">x [ View ] =</span>
    <span
      class="border border-fuchsia-500/50 bg-fuchsia-500/20 px-2 py-1 text-fuchsia-300"
      >VIEW SPACE</span
    >
    <span class="text-teal-400">x [ Projection ] =</span>
    <span
      class="border border-teal-400/50 bg-teal-500/20 px-2 py-1 text-teal-300"
      >CLIP SPACE</span
    >
  </div>
  <div class="grid grid-cols-2 gap-5">
    <div
      v-click="1"
      v-motion
      :initial="{ scale: 1.3, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1 }"
      class="border border-cyan-500/40 bg-gradient-to-br from-cyan-950/40 to-slate-950 p-5"
    >
      <span class="font-mono text-xs text-cyan-400"
        >LEVEL 03 &bull; FOUNDATIONS</span
      >
      <h3 class="mt-1 mb-2 text-lg font-bold text-white">
        OpenGL, Linear Algebra & C++
      </h3>
      <p class="text-xs leading-relaxed text-slate-300">
        Going from "how do I draw a triangle?" to MVP matrices, memory
        management, and structured buffers.
      </p>
    </div>
    <div
      v-click="2"
      v-motion
      :initial="{ scale: 1.3, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1 }"
      class="border border-fuchsia-500/40 bg-gradient-to-br from-fuchsia-950/40 to-slate-950 p-5"
    >
      <span class="font-mono text-xs text-fuchsia-400"
        >LEVEL 04 &bull; HIGH PERFORMANCE GRAPHICS</span
      >
      <h3 class="mt-1 mb-2 text-lg font-bold text-white">
        Modern APIs, Parallelism & Profiling
      </h3>
      <p class="text-xs leading-relaxed text-slate-300">
        Multithreading, Vulkan command buffers, RenderDoc frame captures, and
        making engines.
      </p>
    </div>
  </div>

  <!-- Appears on the 3rd click -->
  <ImageSpotlight
    v-click="3"
    v-motion
    :initial="{ scale: 0.9, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
    src="that_damn_triangle.png"
    aspect="portrait"
    label="01 // DAMN_TRIANGLE"
  />
</div>
