<script setup>
import { computed } from "vue"

const props = defineProps({
  src: {
    type: String,
    default: "",
  },
  srcs: {
    type: Array,
    default: () => [],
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

const resolvePath = (path) =>
  path.startsWith("http") || path.startsWith("/") ? path : `${assetPath}${path}`

const resolvedSrcs = computed(() => {
  if (props.srcs.length > 0) return props.srcs.map(resolvePath)
  return props.src ? [resolvePath(props.src)] : []
})

const wrapperClass = computed(() => {
  if (props.aspect === "square" || props.aspect === "portrait") {
    return "h-[90%] max-w-[90%]"
  }
  return "max-h-[90%] w-[72%] max-w-3xl"
})

const frameClass = computed(() => {
  if (props.aspect === "square") {
    return "min-h-0 flex-1 aspect-square max-w-full"
  }
  if (props.aspect === "portrait") {
    return "min-h-0 flex-1 w-auto max-w-full"
  }
  return "min-h-0 flex-1 aspect-video w-full"
})

const mediaFitClass = computed(() =>
  props.fit === "cover"
    ? "h-full w-full object-cover"
    : "h-full w-full object-contain bg-black",
)
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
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

    <!-- Centered spotlight wrapper (frame + label together) -->
    <div
      :class="wrapperClass"
      class="relative flex flex-col items-start gap-1.5"
    >
      <div
        :class="frameClass"
        class="relative overflow-hidden bg-transparent shadow-2xl shadow-fuchsia-950/50"
      >
        <div
          v-if="resolvedSrcs.length > 1"
          class="grid h-full w-full grid-cols-2 grid-rows-2 gap-2"
        >
          <img
            v-for="(imgSrc, i) in resolvedSrcs"
            :key="i"
            :src="imgSrc"
            :alt="alt || `${label} ${i + 1}`"
            :class="mediaFitClass"
            class="min-h-0 min-w-0 border border-fuchsia-500/50"
          />
        </div>

        <img
          v-else-if="resolvedSrcs.length === 1"
          :src="resolvedSrcs[0]"
          :alt="alt || label"
          :class="mediaFitClass"
        />
      </div>

      <div
        v-if="label"
        class="shrink-0 border border-cyan-400/80 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase"
      >
        {{ label }}
      </div>
    </div>
  </div>
</template>
