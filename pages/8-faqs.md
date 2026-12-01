<!-- SLIDE 8: FAQs -->
<div class="grid h-full grid-cols-12 items-center gap-6">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
  <div class="col-span-7">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-cyan-400"
    >
      &#10022; 08 // SYSTEM_QUERY
    </div>
    <h2 class="mb-4 text-3xl font-bold">
      Questions You're
      <span
        class="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
      >
        Probably Thinking
      </span>
    </h2>
    <div class="space-y-2.5 text-xs">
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
          The industry has improved hugely. Red Kite have no crunch. But there
          are certain scenarios where I can see it being a reality in some
          studios.
        </div>
      </div>
      <div
        v-click
        v-motion
        :initial="{ scale: 1.2, opacity: 0 }"
        :enter="{ scale: 1, opacity: 1 }"
        class="rounded-lg border border-cyan-500/30 bg-slate-950/90 p-3"
      >
        <div class="font-mono font-bold text-cyan-400">
          Q: Do interviews require memorisation?
        </div>
        <div class="mt-0.5 text-slate-300">
          I would say it requires visualisation and experience more than
          anything else.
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
          Q: Has AI affected your job?
        </div>
        <div class="mt-0.5 text-slate-300">
          Short answer: not in a way that worries me. <br />
          Long answer: if you want, I will yap.
        </div>
      </div>
    </div>
  </div>
  <div class="relative col-span-5 flex h-96 items-center justify-center">
    <div
      v-click="1"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute flex w-full"
    >
      <ImageViewport
        src="crunch.jpg"
        aspect="portrait"
        label="01 // CRUNCH_CULTURE"
      />
    </div>
    <div
      v-click="2"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute flex w-full"
    >
      <ImageViewport
        src="question.png"
        aspect="square"
        label="02 // INTERVIEW_QUESTIONS"
      />
    </div>
    <div
      v-click="3"
      v-motion
      :initial="{ scale: 0.85, opacity: 0 }"
      :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
      class="absolute flex w-full"
    >
      <ImageViewport src="ai.png" aspect="landscape" label="03 // AI_EFFECTS" />
    </div>
  </div>
</div>
<ImageSpotlight
  v-click="4"
  v-motion
  :initial="{ scale: 0.9, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  src="dlss5.jpg"
  aspect="landscape"
  label="01 // DLSS5_REAL"
/>
<ImageSpotlight
  v-click="5"
  v-motion
  :initial="{ scale: 0.9, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  src="dlss5meme1.png"
  aspect="landscape"
  label="02 // DLSS5_NOT_REAL"
/>
<ImageSpotlight
  v-click="6"
  v-motion
  :initial="{ scale: 0.9, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  src="dlss5meme2.jpg"
  aspect="landscape"
  label="02 // DLSS5_NOT_REAL"
/>
<ImageSpotlight
  v-click="7"
  v-motion
  :initial="{ scale: 0.9, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  src="minecraft.png"
  aspect="landscape"
  label="02 // MINECRAFT"
/>
<ImageSpotlight
  v-click="8"
  v-motion
  :initial="{ scale: 0.9, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 350 } }"
  src="minecraftdlss5.png"
  aspect="landscape"
  label="02 // NIGHTMARE_MINECRAFT"
/>
