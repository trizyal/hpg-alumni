---
layout: cyber-split
tag: "04 // SYSTEM_GROWTH"
tagColor: fuchsia
---

<h2 class="text-3xl font-bold">
  Rendering & <span class="cyber-grad">Vulkan</span>
</h2>
<p class="mb-4 text-xs text-slate-300">
  The course teaches you a lot. And the courseworks speak for themselves.
</p>

<div class="space-y-2 font-mono text-xs text-slate-200">
  <div v-click="1" class="border border-cyan-500/40 bg-cyan-950/40 p-2.5">
    <span class="text-cyan-400">&#10022;</span> Learn Vulkan and understand what
    is actually happening.
  </div>
  <div v-click="3" class="border border-fuchsia-500/40 bg-fuchsia-950/40 p-2.5">
    <span class="text-fuchsia-400">&#10022;</span> Understand profiling and
    frame captures.
  </div>
  <div v-click="4" class="border border-purple-500/40 bg-purple-950/40 p-2.5">
    <span class="text-purple-400">&#10022;</span> Utilising everything when you
    are making the engine and game.
  </div>
</div>

::right::

<StackItem :z="10" pose="flex-col gap-4">
  <ImageViewport
    src="vulkan_forged.jpg"
    aspect="portrait"
    label="01 // VULKAN_MASCOTS"
  />
  <AudioClipButton src="rafael_vulkan.wav" label="RAFAEL_VULKAN" />
</StackItem>

<StackItem v-click="1" :z="20" pose="translate-x-2 translate-y-2 rotate-1">
  <ImageViewport
    src="drawing_triangle.png"
    aspect="portrait"
    label="02 // VULKAN_TRIANGLE"
  />
</StackItem>

<StackItem v-click="2" :z="25" pose="translate-x-2 translate-y-2 rotate-1">
  <ImageViewport src="renderdoc.jpg" label="03 // RENDERDOC" />
</StackItem>

<StackItem v-click="4" :z="30" pose="translate-x-4 translate-y-4 -rotate-1">
  <!-- TODO: add that meme here -->
  <ImageViewport
    src="your_own_engine.jpg"
    aspect="landscape"
    label="04 // CUSTOM_ENGINE"
  />
</StackItem>
