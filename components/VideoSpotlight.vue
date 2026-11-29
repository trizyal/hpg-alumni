<script setup>
import { ref, onMounted } from "vue"

const props = defineProps({
  src: {
    type: String,
    default: "axiom_swerve_no_audio.mp4",
  },
  label: {
    type: String,
    default: "UBQR // AXIOM_SWERVE",
  },
})

const videoEl = ref(null)

const baseUrl = import.meta.env.BASE_URL || "/"
const assetPath = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`
const resolvedSrc =
  props.src.startsWith("http") || props.src.startsWith("/")
    ? props.src
    : `${assetPath}${props.src}`

onMounted(() => {
  if (videoEl.value) {
    videoEl.value.currentTime = 0
    videoEl.value.play().catch(() => {})
  }
})
</script>

<template>
  <div
    class="fixed inset-0 z-20 flex items-center justify-center pointer-events-none"
  >
    <!-- Vignette across the rest of the slide -->
    <div
      class="absolute inset-0 bg-slate-950/60"
      style="
        background: radial-gradient(
          circle at center,
          rgba(2, 6, 23, 0.25) 35%,
          rgba(2, 6, 23, 0.82) 100%
        );
      "
    />

    <!-- Centered rectangular video frame -->
    <div
      class="relative w-[72%] max-w-3xl aspect-video overflow-hidden border-2 border-fuchsia-500/50 bg-[#07070D] shadow-2xl shadow-fuchsia-950/50"
    >
      <video
        ref="videoEl"
        :src="resolvedSrc"
        autoplay
        loop
        muted
        playsinline
        class="h-full w-full object-contain bg-black"
      />

      <div
        class="absolute top-2.5 left-3 border border-cyan-400/50 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase"
      >
        {{ label }}
      </div>
    </div>
  </div>
</template>
