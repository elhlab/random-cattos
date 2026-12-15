import { existsSync } from "node:fs"
import { defineConfig } from "cf/config"

if (existsSync(".env")) process.loadEnvFile()

const domain = process.env.CLOUDFLARE_DOMAIN

export default defineConfig({
    worker: {
        name: "cattos-page",
        compatibilityDate: "2026-12-15",
        domains: domain ? [domain] : [],
        workersDev: true,
        previewUrls: false
    }
})
