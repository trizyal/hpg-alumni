---
layout: cyber-base
tag: "03 // SYSTEM_EDUCATION"
tagColor: cyan
---

<h2 class="mb-4 text-3xl font-bold">
  3rd & 4th Year: <span class="cyber-grad">Where Everything Clicked</span>
</h2>

<div
  v-motion
  :initial="{ scaleX: 0.3, opacity: 0 }"
  :enter="{ scaleX: 1, opacity: 1, transition: { duration: 600 } }"
  class="cyber-panel mb-5 flex items-center justify-between"
>
  <span class="cyber-pill border-cyan-400/50 bg-cyan-500/20 text-cyan-300"
    >LOCAL SPACE</span
  >
  <span class="text-fuchsia-400">x [ Model ] =</span>
  <span class="cyber-pill border-purple-400/50 bg-purple-500/20 text-purple-300"
    >WORLD SPACE</span
  >
  <span class="text-cyan-400">x [ View ] =</span>
  <span
    class="cyber-pill border-fuchsia-500/50 bg-fuchsia-500/20 text-fuchsia-300"
    >VIEW SPACE</span
  >
  <span class="text-teal-400">x [ Projection ] =</span>
  <span class="cyber-pill border-teal-400/50 bg-teal-500/20 text-teal-300"
    >CLIP SPACE</span
  >
</div>

<div class="grid grid-cols-2 gap-5">
  <CyberCard
    v-click="1"
    color="cyan"
    variant="gradient"
    label="LEVEL 03 • FOUNDATIONS"
  >
    <h3 class="mt-1 mb-2 text-lg font-bold text-white">
      OpenGL, Linear Algebra & C++
    </h3>
    <p class="leading-relaxed">
      Going from "how do I draw a triangle?" to MVP matrices, memory management,
      and structured buffers.
    </p>
  </CyberCard>

  <CyberCard
    v-click="2"
    color="fuchsia"
    variant="gradient"
    label="LEVEL 04 • HIGH PERFORMANCE GRAPHICS"
  >
    <h3 class="mt-1 mb-2 text-lg font-bold text-white">
      Modern APIs, Parallelism & Profiling
    </h3>
    <p class="leading-relaxed">
      Multithreading, Vulkan command buffers, RenderDoc frame captures, and
      making engines.
    </p>
  </CyberCard>
</div>

<ImageSpotlight
  v-click="3"
  src="that_damn_triangle.png"
  aspect="portrait"
  label="01 // DAMN_TRIANGLE"
/>
