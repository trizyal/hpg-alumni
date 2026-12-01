---
layout: cyber-base
tag: "07 // STUDIO_LIFE"
tagColor: fuchsia
---

<script setup lang="ts">
  const gpuPasses = [
    { name: "NANITE", weight: 2, bg: "bg-purple-500" },
    { name: "LUMEN", weight: 2, bg: "bg-fuchsia-500" },
    { name: "BASEPASS", weight: 3, bg: "bg-teal-400" },
    { name: "SHADOW", weight: 7, bg: "bg-cyan-400" },
    { name: "LIGHTING", weight: 2, bg: "bg-yellow-400" },
    { name: "TRANSLUCENCY", weight: 2, bg: "bg-green-400" },
    { name: "POST PROCESSING", weight: 4, bg: "bg-pink-400" },
  ]
</script>

<h2 class="mb-4 text-3xl font-bold">
  How Fun Is the <span class="cyber-grad">Industry Actually?</span>
</h2>

<div
  class="mb-8 border-2 border-fuchsia-500/30 bg-zinc-950/40 p-3 font-mono text-[10px]"
>
  <div class="mb-1.5 flex justify-between text-slate-400">
    <span class="text-cyan-400">FRAME GPU: GRAPHICS // BUILD_DEVELOPMENT</span>
    <span class="text-fuchsia-400">12.3 ms (81 FPS)</span>
  </div>
  <div class="flex h-4 gap-1 overflow-hidden">
    <div
      v-for="pass in gpuPasses"
      :key="pass.name"
      :style="{ flex: pass.weight }"
      class="flex items-center justify-center font-bold text-slate-950"
      :class="pass.bg"
    >
      {{ pass.name }}
    </div>
  </div>
</div>

<div class="grid grid-cols-3 gap-4 text-center">
  <CyberCard v-click="1" color="cyan" variant="box" title="Cool">
    <div class="space-y-1.5 text-slate-200">
      <div>
        <span class="text-cyan-400">&bull;</span> Often bleeding edge while
        performance still being an important factor.
      </div>
      <div>
        <span class="text-cyan-400">&bull;</span> People you work with are
        people with <span class="text-cyan-400">CREDITS</span>.
      </div>
      <div>
        <span class="text-cyan-400">&bull;</span> You make games for a living.
      </div>
      <div><span class="text-cyan-400">&bull;</span> No Web Development.</div>
    </div>
  </CyberCard>

  <CyberCard v-click="2" color="purple" variant="box" title="Meritocratic">
    <div class="space-y-1.5 text-slate-200">
      <div>
        <span class="text-purple-400">&bull;</span> Once you are hired, you are
        your own self.
      </div>
      <div>
        <span class="text-purple-400">&bull;</span> Everyone is eager to learn
        from everyone, as a result there is no social hierarchy.
      </div>
      <div>
        <span class="text-purple-400">&bull;</span> As a Graphics Programmer, my
        opinion on GPU is taken into account very seriously.
      </div>
    </div>
  </CyberCard>

  <CyberCard v-click="3" color="fuchsia" variant="box" title="Artists">
    <div class="space-y-1.5 text-slate-200">
      <div>
        <span class="text-fuchsia-400">&bull;</span> You get artist friends.
      </div>
      <div>
        <span class="text-fuchsia-400">&bull;</span> They will ask you to do fun
        stuff.
      </div>
      <div>
        <span class="text-fuchsia-400">&bull;</span> They make you feel smart
        and useless at the same time.
      </div>
    </div>
  </CyberCard>
</div>

<ImageSpotlight
  v-click="4"
  src="unreal_load.jpg"
  aspect="portrait"
  label="01 // UNREAL_LOADTIME"
/>
