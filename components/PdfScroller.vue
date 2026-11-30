<script setup>
defineProps({
  pages: { type: Array, required: true }, // e.g. ["resume-1.png", "resume-2.png"]
  label: { type: String, default: "" },
})
</script>

<template>
  <div
    class="flex h-full w-full flex-col gap-1.5"
    @wheel.stop
    @pointerdown.stop
  >
    <div
      class="min-h-0 flex-1 space-y-2 overflow-y-auto border-2 border-fuchsia-500/50 bg-[#07070D] p-2 shadow-2xl shadow-fuchsia-950/50"
    >
      <img
        v-for="(page, i) in pages"
        :key="i"
        :src="page"
        class="w-full"
        alt="Document page"
      />
    </div>

    <div
      v-if="label"
      class="w-fit shrink-0 border border-cyan-400/80 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase"
    >
      {{ label }}
    </div>
  </div>
</template>
