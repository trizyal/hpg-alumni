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
  if (props.aspect === "portrait") return "max-h-full max-w-full"
  if (props.aspect === "square") return "max-h-92 aspect-square max-w-full"
  return "max-w-full max-h-92"
})
</script>

<template>
  <div class="inline-flex flex-col items-start gap-1.5">
    <div
      :class="aspectClass"
      class="relative overflow-hidden border-2 border-fuchsia-500/50 bg-black shadow-2xl shadow-fuchsia-950/50"
    >
      <img
        :src="resolvedSrc"
        :alt="alt || label"
        class="h-full w-full object-cover"
      />
    </div>

    <div
      v-if="label"
      class="border border-cyan-400/80 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase"
    >
      {{ label }}
    </div>
  </div>
</template>
