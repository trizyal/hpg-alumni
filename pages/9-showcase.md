<!-- SLIDE 10: CONTACT ME -->
<div class="flex h-full w-full flex-col justify-between">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />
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
      &#10022; 09 // SYSTEM_EXAMPLE &bull; Q&A
    </div>
    <h2
      class="bg-gradient-to-r from-cyan-500 via-white to-fuchsia-500 bg-clip-text text-5xl font-bold text-transparent"
    >
      What have I been doing?
    </h2>
  </div>

  <div class="relative flex h-[68vh] w-full items-center justify-center">
    <div
      v-click="1"
      class="stack-reveal pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <ImageViewport
        src="midnight1.jpg"
        aspect="landscape"
        label="01 // SOUTH_OF_MIDNIGHT"
      />
    </div>
    <div
      v-click="2"
      class="stack-reveal pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <div class="-rotate-2">
        <ImageViewport
          src="midnight2.jpg"
          aspect="landscape"
          label="02 // TWO_TOED_TOM"
        />
      </div>
    </div>
    <div
      v-click="3"
      class="stack-reveal pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <div class="rotate-2">
        <ImageViewport
          src="midnight3.png"
          aspect="landscape"
          label="03 // BLACK_VISTAS?"
        />
      </div>
    </div>
    <div
      v-click="4"
      class="stack-reveal pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <ImageViewport
        src="midnight4_overshading.png"
        aspect="landscape"
        label="04 // WHAT_IS_BAD?"
      />
    </div>
    <div
      v-click="5"
      class="stack-reveal pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <ImageViewport src="face.png" aspect="square" label="05 // FACE" />
    </div>
  </div>
</div>
