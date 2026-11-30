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
    default: "landscape", // "landscape" | "portrait"
  },
})

const baseUrl = import.meta.env.BASE_URL || "/"
const assetPath = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`

const resolvedSrc = computed(() =>
  props.src.startsWith("http") || props.src.startsWith("/")
    ? props.src
    : `${assetPath}${props.src}`,
)

const aspectClass = computed(() => {
  if (props.aspect === "portrait") return "max-h-[24rem] aspect-[3/4] w-auto"
  if (props.aspect === "square") return "max-h-[22rem] aspect-square w-auto"
  return "aspect-video w-full"
})
</script>

<template>
  <div
    :class="aspectClass"
    class="relative overflow-hidden rounded-lg border-2 border-fuchsia-500/50 bg-[#07070D] shadow-2xl shadow-fuchsia-950/50"
  >
    <img
      :src="resolvedSrc"
      :alt="alt || label"
      class="h-full w-full object-cover"
    />

    <div
      v-if="label"
      class="absolute bottom-2.5 left-3 border border-cyan-400/50 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase"
    >
      {{ label }}
    </div>
  </div>
</template>
