<!-- layouts/cyber-split.vue -->
<script setup lang="ts">
defineProps<{
  tag?: string
  tagColor?: 'cyan' | 'fuchsia' | 'purple' | 'teal'
}>()

const tagColors = {
  cyan: 'text-cyan-400',
  fuchsia: 'text-fuchsia-400',
  purple: 'text-purple-400',
  teal: 'text-teal-400',
}
</script>

<template>
  <div class="slidev-layout relative grid h-full grid-cols-12 items-center gap-6">
    <div class="col-span-7">
      <div
        v-if="tag"
        style="view-transition-name: section-tag"
        class="mb-1 font-mono text-xs"
        :class="tagColors[tagColor || 'cyan']"
      >
        &#10022; {{ tag }}
      </div>
      <slot />
    </div>

    <div class="relative col-span-5 flex h-96 items-center justify-center">
      <slot name="right" />
    </div>

    <!-- Optional full-slide overlays like ImageSpotlight -->
    <slot name="overlay" />
  </div>
</template>