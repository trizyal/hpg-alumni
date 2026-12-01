---
layout: cyber-base
tag: "05 // SYSTEM_OPPORTUNITY"
tagColor: teal
class: "flex flex-col justify-between"
---

<script setup lang="ts">
  const stack = [
    {
      click: 1,
      z: 10,
      pose: "-rotate-2",
      src: "ubqr.png",
      aspect: "square",
      label: "01 // UBQR",
    },
    {
      click: 2,
      z: 20,
      pose: "translate-x-3 translate-y-2 rotate-1",
      src: "axiom_swerve.png",
      aspect: "square",
      label: "02 // AXIOM_SWERVE",
    },
    {
      click: 3,
      z: 25,
      pose: "translate-x-4 translate-y-2 rotate-1",
      src: "ubqr_car.jpg",
      aspect: "landscape",
      label: "03 // AXIOM_SWERVE_GRAPHICS",
    },
    {
      click: 4,
      z: 30,
      pose: "translate-x-2 translate-y-4 -rotate-1",
      src: "game_republic.jpg",
      aspect: "landscape",
      label: "04 // GAME_REPUBLIC",
    },
    {
      click: 5,
      z: 40,
      pose: "rotate-1",
      src: "GR2025.jpg",
      aspect: "landscape",
      label: "05 // STUDENT_SHOWCASE_2025",
    },
    {
      click: 6,
      z: 45,
      pose: "translate-x-8 translate-y-5 rotate-1",
      src: "GR2025-win.jpg",
      aspect: "landscape",
      label: "05 // UBQR_WINS",
    },
  ]

  const timeline = [
    {
      step: "Game Republic",
      date: "17 June",
      pill: "border-cyan-400/50 bg-cyan-500/20 text-cyan-300",
      text: "text-cyan-300",
    },
    {
      step: "Interview",
      date: "19 June",
      pill: "border-teal-400/50 bg-teal-500/20 text-teal-300",
      text: "text-teal-400",
    },
    {
      step: "Confirmation",
      date: "24 June",
      pill: "border-fuchsia-400/50 bg-fuchsia-500/20 text-fuchsia-300",
      text: "text-fuchsia-400",
    },
    {
      step: "Studio Visit",
      date: "1 July",
      pill: "border-purple-400/50 bg-purple-500/20 text-purple-300",
      text: "text-purple-400",
    },
    {
      step: "Contract",
      date: "9 July",
      pill: "border-cyan-400/50 bg-cyan-500/20 text-cyan-300",
      text: "text-cyan-400",
    },
    {
      step: "Graduation",
      date: "17 July",
      pill: "border-teal-400/50 bg-teal-500/20 text-teal-300",
      text: "text-teal-400",
    },
    {
      step: "Job Start",
      date: "21 July",
      pill: "border-fuchsia-400/50 bg-fuchsia-500/20 text-fuchsia-300",
      text: "text-fuchsia-400",
    },
  ]
</script>

<h2 class="mb-2 text-3xl font-bold">
  How I got a Job in the <span class="cyber-grad-alt">Games Industry</span>
</h2>

<div class="relative flex h-[68vh] w-full items-center justify-center">
  <StackItem
    v-for="item in stack"
    :key="item.label"
    v-click="item.click"
    :z="item.z"
    :pose="item.pose"
  >
    <ImageViewport :src="item.src" :aspect="item.aspect" :label="item.label" />
  </StackItem>

  <StackItem v-click="7" :z="50">
    <div
      class="mb-5 flex items-center justify-between gap-4 border-2 border-fuchsia-500/50 bg-zinc-950/90 p-3 font-mono text-xs"
    >
      <div
        v-for="t in timeline"
        :key="t.step"
        class="flex flex-col items-center gap-2"
      >
        <span class="cyber-pill" :class="t.pill">{{ t.step }}</span>
        <span :class="t.text">{{ t.date }}</span>
      </div>
    </div>
  </StackItem>
</div>
