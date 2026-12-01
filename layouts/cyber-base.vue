<!-- layouts/cyber-base.vue -->
<script setup lang="ts">
defineProps<{
  tag?: string
  tagColor?: 'cyan' | 'fuchsia' | 'purple' | 'teal'
  class?: string
}>()

const tagColors = {
  cyan: 'text-cyan-400',
  fuchsia: 'text-fuchsia-400',
  purple: 'text-purple-400',
  teal: 'text-teal-400',
}
</script>

<template>
  <div class="slidev-layout relative h-full w-full" :class="$props.class">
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
</template>