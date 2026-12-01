---
layout: cyber-base
---

<script setup lang="ts">
  const contacts = [
    {
      prefix: "EMail:",
      value: "tejaswarizyal4@gmail.com",
      href: "mailto:tejaswarizyal4@gmail.com",
      theme: "cyan",
    },
    {
      prefix: "EMail:",
      value: "t.rizyal@redkitegames.co.uk",
      href: "mailto:t.rizyal@redkitegames.co.uk",
      theme: "cyan",
    },
    {
      prefix: "LinkedIn:",
      value: "/in/trizyal",
      href: "https://www.linkedin.com/in/trizyal",
      theme: "fuchsia",
    },
    {
      prefix: "This Presentation:",
      value: "hpg-alumni.hestiagraphics.com",
      href: "https://hpg-alumni.hestiagraphics.com",
      theme: "fuchsia",
    },
  ]

  const pillStyles = {
    cyan: {
      box: "!border-cyan-400/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]",
      text: "text-cyan-400",
    },
    fuchsia: {
      box: "!border-fuchsia-400/50 hover:shadow-[0_0_20px_rgba(255,42,133,0.3)]",
      text: "text-fuchsia-400",
    },
  }
</script>

<div
  v-motion
  :initial="{ scale: 0.45, opacity: 0 }"
  :enter="{ scale: 1, opacity: 1, transition: { duration: 700, type: 'spring' } }"
  class="relative flex h-full flex-col items-center justify-center text-center"
>
  <div
    class="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-500/15 via-fuchsia-500/15 to-purple-500/15 blur-3xl"
  />

  <div
    style="view-transition-name: section-tag"
    class="mb-3 font-mono text-xs tracking-widest text-fuchsia-400 uppercase"
  >
    &#10022; 10 // SYSTEM_KILL &bull; Q&amp;A
  </div>

  <h2 class="cyber-grad-hero mb-4 text-5xl font-bold">Ask Me Anything!</h2>
  <p class="mb-8 max-w-md text-sm text-slate-300">Or reach out.</p>

  <div
    class="relative z-10 flex max-w-full flex-wrap justify-center gap-4 font-mono text-sm"
  >
    <a
      v-for="c in contacts"
      :key="c.value"
      :href="c.href"
      target="_blank"
      rel="noopener noreferrer"
      class="border !border-solid bg-black/80 px-5 py-3 break-all !no-underline transition"
      :class="pillStyles[c.theme].box"
    >
      <span class="text-slate-100">{{ c.prefix }}</span>
      <span class="ml-1" :class="pillStyles[c.theme].text">{{ c.value }}</span>
    </a>
  </div>
</div>
