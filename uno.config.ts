import { defineConfig } from "unocss"

export default defineConfig({
  shortcuts: {
    "cyber-grad":
      "bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent",
    "cyber-grad-alt":
      "bg-gradient-to-r from-teal-300 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent",
    "cyber-pill": "border px-2 py-1 font-mono text-xs",
    "cyber-panel":
      "border border-fuchsia-500/30 bg-zinc-950/40 p-3 font-mono text-xs",
    "cyber-grad-hero":
      "bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300 bg-clip-text text-transparent",
  },
})
