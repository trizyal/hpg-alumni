<script setup>
import { computed } from "vue"

const props = defineProps({
  src: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: "",
  },
  alt: {
    type: String,
    default: "",
  },
  aspect: {
    type: String,
    default: "landscape", // "landscape" | "square" | "portrait"
  },
  fit: {
    type: String,
    default: "contain", // "contain" | "cover"
  },
})

const baseUrl = import.meta.env.BASE_URL || "/"
const assetPath = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`

const resolvedSrc = computed(() =>
  props.src.startsWith("http") || props.src.startsWith("/")
    ? props.src
    : `${assetPath}${props.src}`,
)

const frameClass = computed(() => {
  if (props.aspect === "square") {
    return "aspect-square h-[90%] w-auto max-w-[90%]"
  }
  if (props.aspect === "portrait") {
    return "w-auto h-[90%] max-w-[90%]"
  }
  return "aspect-video w-[72%] max-w-3xl"
})

const mediaFitClass = computed(() =>
  props.fit === "cover"
    ? "h-full w-full object-cover"
    : "h-full w-full object-contain bg-black",
)
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
  >
    <!-- Vignette across the rest of the slide -->
    <div
      class="absolute inset-0 bg-slate-950/60"
      style="
        background: radial-gradient(
          circle at center,
          rgba(2, 6, 23, 0.25) 35%,
          rgba(2, 6, 23, 0.85) 100%
        );
      "
    />

    <!-- Centered spotlight frame -->
    <div
      :class="frameClass"
      class="relative overflow-hidden rounded-lg border-2 border-fuchsia-500/50 bg-[#07070D] shadow-2xl shadow-fuchsia-950/50"
    >
      <img :src="resolvedSrc" :alt="alt || label" :class="mediaFitClass" />

      <div
        v-if="label"
        class="absolute top-2.5 left-3 border border-cyan-400/50 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase"
      >
        {{ label }}
      </div>
    </div>
  </div>
</template>
