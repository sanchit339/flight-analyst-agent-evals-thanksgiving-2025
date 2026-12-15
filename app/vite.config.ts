import path from "node:path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

// GitHub Pages serves this project at /flight-analyst-agent-evals-thanksgiving-2025/
export default defineConfig({
  base: "/flight-analyst-agent-evals-thanksgiving-2025/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})
