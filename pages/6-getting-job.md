<!-- SLIDE 6: GETTING A JOB FROM IT -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div class="col-span-7">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-purple-400"
    >
      &#10022; 06 // SYSTEM_HINTS
    </div>
    <h2 class="mb-4 text-3xl font-bold">
      My
      <span
        class="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
        >Recommendations
      </span>
    </h2>
    <div class="space-y-2.5 text-xs">
      <div
        v-click
        v-motion
        :initial="{ scale: 0.75, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="border-y border-r border-l-4 border-cyan-400 bg-zinc-950/40 p-3.5"
      >
        <strong class="text-cyan-300"> 1. Your FYP & Game Engines: </strong>
        Studios care about niche technology that you have developed in depth.
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 0.75, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="border-y border-r border-l-4 border-teal-400 bg-zinc-950/40 p-3.5"
      >
        <strong class="text-teal-300">2. Strong Fundamentals:</strong>
        Not just your data structures and algorithms for the sake of knowing
        them. More like the fundamentals to read an academic paper and be able
        to somewhat understand and implement them.
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 0.75, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="border-y border-r border-l-4 border-fuchsia-500 bg-zinc-950/40 p-3.5"
      >
        <strong class="text-fuchsia-300">3. Expression:</strong>
        Studios are competitive and artistic. Programming skills and knowledge
        are a given. They want people who have stories, ambition, opinions and
        skills.
      </div>
    </div>
  </div>
  <div class="relative col-span-5 flex h-96 items-center justify-center">
    <div
      v-click="3"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute flex w-full"
    >
      <ImageViewport src="main1.png" label="01 // Toon_Shaded_Smoke" />
    </div>
  </div>
  <ImageSpotlight
    v-click="4"
    v-motion
    :initial="{ scale: 0.9, opacity: 0 }"
    :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
    :srcs="['diffuse1.png', 'colormask1.png', 'smoke1.png', 'main1.png']"
    fit="cover"
    label="02 // TOON_SHADING_RENDER_PASSES"
  />
</div>
