<!-- SLIDE 8: FAQs -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div class="col-span-8">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-cyan-400"
    >
      &#10022; 08 // DATA_STREAM
    </div>
    <h2 class="mb-4 text-3xl font-bold">Questions You're Probably Thinking</h2>
    <div class="space-y-2.5 text-xs">
      <div
        v-click
        v-motion
        :initial="{ scale: 1.2, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border border-cyan-500/30 bg-slate-950/90 p-3"
      >
        <div class="font-mono font-bold text-cyan-400">
          Q: Do I need to be a math genius?
        </div>
        <div class="mt-0.5 text-slate-300">
          No—you need strong intuition for vectors, matrices, and trig, plus
          knowing how to visualize spaces.
        </div>
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 1.2, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border border-purple-500/30 bg-slate-950/90 p-3"
      >
        <div class="font-mono font-bold text-purple-400">
          Q: Unreal/Unity vs. Custom C++ Engine for portfolio?
        </div>
        <div class="mt-0.5 text-slate-300">
          Custom C++ (OpenGL/DX12/Vulkan) proves you understand the metal;
          custom shaders in UE5 are a great bonus.
        </div>
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 1.2, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border border-fuchsia-500/30 bg-slate-950/90 p-3"
      >
        <div class="font-mono font-bold text-fuchsia-400">
          Q: Is crunch still everywhere?
        </div>
        <div class="mt-0.5 text-slate-300">
          The industry has improved hugely—ask studios directly about work-life
          balance during interviews!
        </div>
      </div>
    </div>
  </div>
  <div
    v-motion
    :initial="{ scale: 0.5, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1 }"
    class="col-span-4 h-72"
  >
    <ShaderViewport sceneType="hero" initialMode="wireframe" />
  </div>
</div>
