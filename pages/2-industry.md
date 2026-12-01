---
layout: cyber-split
tag: "02 // SYSTEM_ROLE"
tagColor: fuchsia
---

<h2 class="mb-4 text-3xl font-bold">
  What Does a <span class="cyber-grad">Graphics Programmer</span> Do?
</h2>

<div class="space-y-3">
  <CyberCard v-click="1" color="cyan" label="01 // RENDER FEATURES">
    Lighting passes, PBR materials, shadows, and post-FX that define the game's
    visual identity.
  </CyberCard>

  <CyberCard v-click="2" color="fuchsia" label="02 // PERFORMANCE OPTIMIZATION">
    Profiling GPU bottlenecks with Frame Profilers to hit a locked
    <strong class="text-cyan-300">16.6ms (60fps)</strong> or
    <strong class="text-fuchsia-300">33.3ms (30fps)</strong>.
  </CyberCard>

  <CyberCard v-click="3" color="purple" label="03 // ENGINE MODIFICATIONS">
    Building tools and adding features to the engine so artists can push visual
    fidelity without melting console memory or GPU budgets.
  </CyberCard>
</div>

::right::

<StackItem v-click="1" :z="10" pose="-rotate-2">
  <ImageViewport src="hazel.jpg" aspect="portrait" label="01 // HAZEL" />
</StackItem>

<StackItem v-click="2" :z="20" pose="translate-x-2 translate-y-2 rotate-1">
  <ImageViewport src="unreal_insights.png" label="02 // UNREAL_INSIGHTS" />
</StackItem>

<StackItem v-click="3" :z="30" pose="translate-x-4 translate-y-4 -rotate-1">
  <!-- TODO: add that meme here -->
  <ImageViewport
    src="unreal_code.jpg"
    aspect="square"
    label="03 // UNREAL_ENGINE"
  />
</StackItem>

::overlay::

<ImageSpotlight
  v-click="4"
  src="renderer_of_worlds.jpg"
  aspect="portrait"
  label="04 // RENDERER_OF_WORLDS"
/>
