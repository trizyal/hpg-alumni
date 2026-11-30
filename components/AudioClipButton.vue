<script setup>
import { computed, onBeforeUnmount, ref } from "vue"

const props = defineProps({
  src: {
    type: String,
    default: "rafael_vulkan.wav",
  },
  label: {
    type: String,
    default: "RAFAEL // VULKAN.WAV",
  },
})

const audioEl = ref(null)
const isPlaying = ref(false)

const baseUrl = import.meta.env.BASE_URL || "/"
const assetPath = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`

const resolvedSrc = computed(() =>
  props.src.startsWith("http") || props.src.startsWith("/")
    ? props.src
    : `${assetPath}${props.src}`,
)

async function togglePlay() {
  const el = audioEl.value
  if (!el) return

  if (isPlaying.value) {
    el.pause()
    isPlaying.value = false
    return
  }

  try {
    await el.play()
    isPlaying.value = true
  } catch {
    isPlaying.value = false
  }
}

function handleEnded() {
  isPlaying.value = false
}

onBeforeUnmount(() => {
  if (audioEl.value) {
    audioEl.value.pause()
    audioEl.value.currentTime = 0
  }
})
</script>

<template>
  <div class="inline-flex items-center">
    <audio
      ref="audioEl"
      :src="resolvedSrc"
      preload="none"
      @ended="handleEnded"
    />

    <button
      type="button"
      @click.stop="togglePlay"
      class="inline-flex cursor-pointer items-center gap-2 border border-fuchsia-500/50 bg-slate-950/90 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400 hover:text-cyan-200"
      :title="isPlaying ? 'Pause audio' : 'Play audio'"
    >
      <span class="text-fuchsia-400">{{ isPlaying ? "❚❚" : "▶" }}</span>
      <span>{{ isPlaying ? "PLAYING" : "PLAY" }}</span>
      <span class="text-slate-400">// {{ label }}</span>
    </button>
  </div>
</template>
