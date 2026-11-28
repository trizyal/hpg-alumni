<!-- SLIDE 8: FAQs -->
<div class="grid grid-cols-12 gap-6 h-full items-center">
  <div class="col-span-8">
    <div style="view-transition-name: section-tag" class="font-mono text-xs text-cyan-400 mb-1">&#10022; 08 // DATA_STREAM</div>
    <h2 class="text-3xl font-bold mb-4">Questions You're Probably Thinking</h2>
    <div class="space-y-2.5 text-xs">
      <div v-click v-motion :initial="{ scale: 1.2, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3 rounded-lg bg-slate-950/90 border border-cyan-500/30">
        <div class="font-mono text-cyan-400 font-bold">Q: Do I need to be a math genius?</div>
        <div class="text-slate-300 mt-0.5">No—you need strong intuition for vectors, matrices, and trig, plus knowing how to visualize spaces.</div>
      </div>
      <div v-click v-motion :initial="{ scale: 1.2, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3 rounded-lg bg-slate-950/90 border border-purple-500/30">
        <div class="font-mono text-purple-400 font-bold">Q: Unreal/Unity vs. Custom C++ Engine for portfolio?</div>
        <div class="text-slate-300 mt-0.5">Custom C++ (OpenGL/DX12/Vulkan) proves you understand the metal; custom shaders in UE5 are a great bonus.</div>
      </div>
      <div v-click v-motion :initial="{ scale: 1.2, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="p-3 rounded-lg bg-slate-950/90 border border-fuchsia-500/30">
        <div class="font-mono text-fuchsia-400 font-bold">Q: Is crunch still everywhere?</div>
        <div class="text-slate-300 mt-0.5">The industry has improved hugely—ask studios directly about work-life balance during interviews!</div>
      </div>
    </div>
  </div>
  <div v-motion :initial="{ scale: 0.5, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }" class="col-span-4 h-72">
    <ShaderViewport sceneType="hero" initialMode="wireframe" />
  </div>
</div>
