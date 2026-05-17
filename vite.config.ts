import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      proxy: {
        "/api/aa": {
          target: "https://artificialanalysis.ai",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/aa/, "/api/v2"),
          headers: {
            "x-api-key": env.VITE_AA_API_KEY ?? "",
          },
        },
        "/api/ai": {
          target: env.VITE_AI_API_URL ?? "https://token-plan-sgp.xiaomimimo.com/v1/chat/completions",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/ai/, "/v1"),
          headers: {
            Authorization: `Bearer ${env.VITE_AI_API_KEY ?? ""}`,
          },
        },
      },
    },
  }
})
