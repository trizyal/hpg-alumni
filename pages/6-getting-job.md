---
layout: cyber-split
tag: "06 // SYSTEM_HINTS"
tagColor: purple
---

<h2 class="mb-4 text-3xl font-bold">
  My <span class="cyber-grad">Recommendations</span>
</h2>

<div class="space-y-2.5">
  <CyberCard v-click color="cyan">
    <strong class="text-cyan-300">1. Your FYP & Game Engines:</strong>
    Studios care about niche technology that you have developed in depth.
  </CyberCard>

  <CyberCard v-click color="teal">
    <strong class="text-teal-300">2. Strong Fundamentals:</strong>
    Not just your data structures and algorithms for the sake of knowing them.
    More like the fundamentals to read an academic paper and be able to somewhat
    understand and implement them.
  </CyberCard>

  <CyberCard v-click color="fuchsia">
    <strong class="text-fuchsia-300">3. Expression:</strong>
    Studios are competitive and artistic. Programming skills and knowledge are a
    given. They want people who have stories, ambition, opinions and skills.
  </CyberCard>
</div>

::right::

<StackItem v-click="3" :z="10">
  <ImageViewport src="main1.png" label="01 // Toon_Shaded_Smoke" />
</StackItem>

::overlay::

<ImageSpotlight
  v-click="4"
  :srcs="['diffuse1.png', 'colormask1.png', 'smoke1.png', 'main1.png']"
  fit="cover"
  label="02 // TOON_SHADING_RENDER_PASSES"
/>
