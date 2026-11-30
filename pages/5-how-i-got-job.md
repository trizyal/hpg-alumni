<!-- SLIDE 5: THE JOY OF MAKING A GAME -->
<div class="flex h-full w-full flex-col justify-between">
  <div
    class="pointer-events-none fixed inset-3 z-30 border-2 border-fuchsia-500/30"
  />

  <div class="mb-2">
    <div
      style="view-transition-name: section-tag"
      class="mb-1 font-mono text-xs text-teal-400"
    >
      &#10022; 05 // SYSTEM_OPPORTUNITY
    </div>
    <h2 class="text-3xl font-bold">
      How I got a Job in the
      <span
        class="bg-gradient-to-r from-teal-300 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
        >Games Industry</span
      >
    </h2>
  </div>

  <div class="relative flex h-[68vh] w-full items-center justify-center">
    <!-- 01: Square -->
    <div
      v-click="1"
      class="stack-reveal pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <div class="-rotate-2">
        <ImageViewport src="ubqr.png" aspect="square" label="01 // UBQR" />
      </div>
    </div>
    <!-- 02: Square -->
    <div
      v-click="2"
      class="stack-reveal pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
    >
      <div class="translate-x-3 translate-y-2 rotate-1">
        <ImageViewport
          src="axiom_swerve.png"
          aspect="square"
          label="02 // AXIOM_SWERVE"
        />
      </div>
    </div>
    <!-- 03: Landscape -->
    <div
      v-click="3"
      class="stack-reveal pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
    >
      <div class="translate-x-6 translate-y-4 -rotate-1">
        <ImageViewport
          src="game_republic.jpg"
          aspect="landscape"
          label="03 // GAME_REPUBLIC"
        />
      </div>
    </div>
    <!-- 04: Landscape -->
    <div
      v-click="4"
      class="stack-reveal pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
    >
      <div class="translate-x-50 translate-y-5 rotate-1">
        <ImageViewport
          src="GR2025.jpg"
          aspect="landscape"
          label="04 // STUDENT_SHOWCASE_2025"
        />
      </div>
    </div>
    <div
      v-click="5"
      class="stack-reveal pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
    >
      <div class="translate-x-3 translate-y-5 rotate-1">
        <ImageViewport
          src="GR2025-win.jpg"
          aspect="landscape"
          label="04 // UBQR_WINS"
        />
      </div>
    </div>
  </div>
</div>
