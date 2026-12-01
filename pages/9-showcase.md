---
layout: cyber-base
class: "flex flex-col justify-between"
---

<script setup lang="ts">
  const showcase = [
    {
      click: 1,
      z: 10,
      pose: "",
      src: "midnight1.jpg",
      aspect: "landscape",
      label: "01 // SOUTH_OF_MIDNIGHT",
    },
    {
      click: 2,
      z: 20,
      pose: "-rotate-2",
      src: "midnight2.jpg",
      aspect: "landscape",
      label: "02 // TWO_TOED_TOM",
    },
    {
      click: 3,
      z: 30,
      pose: "rotate-2",
      src: "midnight3.png",
      aspect: "landscape",
      label: "03 // BLACK_VISTAS?",
    },
    {
      click: 4,
      z: 40,
      pose: "",
      src: "midnight4_overshading.png",
      aspect: "landscape",
      label: "04 // WHAT_IS_BAD?",
    },
    {
      click: 5,
      z: 50,
      pose: "",
      src: "face.png",
      aspect: "square",
      label: "05 // FACE",
    },
  ]
</script>

<div
  v-motion
  :initial="{ scale: 0.45, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 700, type: 'spring' } }"
  class="relative flex flex-col text-center"
>
  <div
    style="view-transition-name: section-tag"
    class="mb-3 font-mono text-xs tracking-widest text-fuchsia-400 uppercase"
  >
    &#10022; 09 // SYSTEM_EXAMPLE &bull; Q&amp;A
  </div>
  <h2 class="cyber-grad-hero text-5xl font-bold">What have I been doing?</h2>
</div>

<div class="relative flex h-[68vh] w-full items-center justify-center">
  <StackItem
    v-for="item in showcase"
    :key="item.click"
    v-click="item.click"
    :z="item.z"
    :pose="item.pose"
  >
    <ImageViewport :src="item.src" :aspect="item.aspect" :label="item.label" />
  </StackItem>
</div>
