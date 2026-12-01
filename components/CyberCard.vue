<!-- components/CyberCard.vue -->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  color?: 'cyan' | 'fuchsia' | 'purple' | 'teal'
  variant?: 'accent' | 'tinted' | 'box' | 'gradient'
  label?: string
  title?: string
}>(), {
  color: 'cyan',
  variant: 'accent',
})

const styles = {
  cyan: {
    accent: 'border-y border-r border-l-4 border-l-cyan-400 border-slate-800 bg-zinc-950/40 p-3.5',
    tinted: 'border-y border-r border-l-4 border-l-cyan-400 border-cyan-500/30 bg-cyan-600/20 p-3.5',
    box: 'border-2 border-cyan-500/40 bg-cyan-950/40 p-4',
    gradient: 'border border-cyan-500/40 bg-gradient-to-br from-cyan-950/40 to-slate-950 p-5',
    label: 'text-cyan-400',
    title: 'text-cyan-300',
  },
  fuchsia: {
    accent: 'border-y border-r border-l-4 border-l-fuchsia-500 border-slate-800 bg-zinc-950/40 p-3.5',
    tinted: 'border-y border-r border-l-4 border-l-fuchsia-500 border-fuchsia-500/30 bg-fuchsia-600/20 p-3.5',
    box: 'border-2 border-fuchsia-500/40 bg-fuchsia-950/40 p-4',
    gradient: 'border border-fuchsia-500/40 bg-gradient-to-br from-fuchsia-950/40 to-slate-950 p-5',
    label: 'text-fuchsia-400',
    title: 'text-fuchsia-300',
  },
  purple: {
    accent: 'border-y border-r border-l-4 border-l-purple-400 border-slate-800 bg-zinc-950/40 p-3.5',
    tinted: 'border-y border-r border-l-4 border-l-purple-500 border-purple-500/30 bg-purple-600/20 p-3.5',
    box: 'border-2 border-purple-500/40 bg-purple-950/40 p-4',
    gradient: 'border border-purple-500/40 bg-gradient-to-br from-purple-950/40 to-slate-950 p-5',
    label: 'text-purple-400',
    title: 'text-purple-300',
  },
  teal: {
    accent: 'border-y border-r border-l-4 border-l-teal-400 border-slate-800 bg-zinc-950/40 p-3.5',
    tinted: 'border-y border-r border-l-4 border-l-teal-400 border-teal-500/30 bg-teal-600/20 p-3.5',
    box: 'border-2 border-teal-500/40 bg-teal-950/40 p-4',
    gradient: 'border border-teal-500/40 bg-gradient-to-br from-teal-950/40 to-slate-950 p-5',
    label: 'text-teal-400',
    title: 'text-teal-300',
  },
}
</script>

<template>
  <div :class="styles[props.color][props.variant]" class="text-xs text-slate-300">
    <div v-if="label" class="font-mono text-xs font-bold" :class="styles[props.color].label">
      {{ label }}
    </div>
    <h3 v-if="title" class="mt-1 mb-2 text-sm font-bold" :class="styles[props.color].title">
      {{ title }}
    </h3>
    <div :class="{ 'mt-1': label && !title }">
      <slot />
    </div>
  </div>
</template>