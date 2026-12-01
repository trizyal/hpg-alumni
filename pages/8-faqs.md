---
layout: cyber-split
tag: "08 // SYSTEM_QUERY"
tagColor: cyan
---

<script setup lang="ts">
  const dlssSpotlights = [
    { click: 4, src: "dlss5.jpg", label: "01 // DLSS5_REAL" },
    { click: 5, src: "dlss5meme1.png", label: "02 // DLSS5_NOT_REAL" },
    { click: 6, src: "dlss5meme2.jpg", label: "03 // DLSS5_NOT_REAL" },
    { click: 7, src: "minecraft.png", label: "04 // MINECRAFT" },
    { click: 8, src: "minecraftdlss5.png", label: "05 // NIGHTMARE_MINECRAFT" },
  ]
</script>

<h2 class="mb-4 text-3xl font-bold">
  Questions You're <span class="cyber-grad">Probably Thinking</span>
</h2>

<div class="space-y-2.5">
  <CyberCard
    v-click="1"
    color="fuchsia"
    variant="tinted"
    label="Q: Is crunch still everywhere?"
  >
    The industry has improved hugely. Red Kite have no crunch. But there are
    certain scenarios where I can see it being a reality in some studios.
  </CyberCard>

  <CyberCard
    v-click="2"
    color="cyan"
    variant="tinted"
    label="Q: Do interviews require memorisation?"
  >
    I would say it requires visualisation and experience more than anything
    else.
  </CyberCard>

  <CyberCard
    v-click="3"
    color="purple"
    variant="tinted"
    label="Q: Has AI affected your job?"
  >
    Short answer: not in a way that worries me.<br />
    Long answer: if you want, I will yap.
  </CyberCard>
</div>

::right::

<StackItem v-click="1" :z="10">
  <ImageViewport
    src="crunch.jpg"
    aspect="portrait"
    label="01 // CRUNCH_CULTURE"
  />
</StackItem>

<StackItem v-click="2" :z="20">
  <ImageViewport
    src="question.png"
    aspect="square"
    label="02 // INTERVIEW_QUESTIONS"
  />
</StackItem>

<StackItem v-click="3" :z="30">
  <ImageViewport src="ai.png" aspect="landscape" label="03 // AI_EFFECTS" />
</StackItem>

::overlay::

<ImageSpotlight
  v-for="s in dlssSpotlights"
  :key="s.click"
  v-click="s.click"
  :src="s.src"
  aspect="landscape"
  :label="s.label"
/>
