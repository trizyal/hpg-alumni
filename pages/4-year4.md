<!-- SLIDE 4: Vulkan -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div
    v-motion
    :initial="{ scale: 0.55, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 600 } }"
    class="col-span-7"
  >
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-fuchsia-400"
    >
      &#10022; 04 // SYSTEM_GROWTH
    </div>
    <h2 class="text-3xl font-bold">
      Rendering &
      <span
        class="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent"
        >Vulkan</span
      >
    </h2>
    <p class="mb-4 text-xs text-slate-300">
      The course teaches you a lot. And the courseworks speak for themselves.
    </p>
    <div class="space-y-2 font-mono text-xs text-slate-200">
      <div v-click class="border border-cyan-500/40 bg-cyan-950/40 p-2.5">
        <span class="text-cyan-400">&#10022;</span>
        Learn Vulkan and understand what is actually happening.
      </div>
      <div
        v-click="3"
        class="rounded border border-fuchsia-500/40 bg-fuchsia-950/40 p-2.5"
      >
        <span class="text-fuchsia-400">&#10022;</span>
        Understand profiling and frame captures.
      </div>
      <div
        v-click="4"
        class="rounded border border-purple-500/40 bg-purple-950/40 p-2.5"
      >
        <span class="text-purple-400">&#10022;</span>
        Utilising everything when you are making the engine and game.
      </div>
    </div>
  </div>
  <!-- Right: Stacked Images appearing on top of older ones -->
  <div class="relative col-span-5 flex h-96 items-center justify-center">
    <!-- Image 1 + Audio button underneath -->
    <div
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute z-10 flex flex-col items-center justify-center gap-4"
    >
      <ImageViewport
        src="vulkan_forged.jpg"
        aspect="portrait"
        label="01 // VULKAN_MASCOTS"
      />
      <AudioClipButton src="rafael_vulkan.wav" label="RAFAEL_VULKAN" />
    </div>
    <!-- Image 2 (stacks on top of Image 1) -->
    <div
      v-click="1"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute z-20 flex w-full translate-x-2 translate-y-2 rotate-1 items-center justify-center"
    >
      <ImageViewport
        src="drawing_triangle.png"
        aspect="portrait"
        label="02 // VULKAN_TRIANGLE"
      />
    </div>
    <div
      v-click="2"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute z-20 flex w-full translate-x-2 translate-y-2 rotate-1 items-center justify-center"
    >
      <ImageViewport src="renderdoc.jpg" label="03 // RENDERDOC" />
    </div>
    <div
      v-click="4"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute z-30 flex w-full translate-x-4 translate-y-4 -rotate-1 items-center justify-center"
    >
      <!-- TODO: add that meme here -->
      <ImageViewport
        src="your_own_engine.jpg"
        aspect="landscape"
        label="04 // CUSTOM_ENGINE"
      />
    </div>
  </div>
</div>
