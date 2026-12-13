import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set only for the GitHub Pages build (e.g. /Francesca/).
// Local dev and other hosts keep serving from the root.
const base = process.env.BASE_PATH || '/'

// Prefix root-relative public paths ("/img/...", "/#section") with the base path.
const basePaths = () => ({
  name: 'base-paths',
  enforce: 'pre',
  transform(code, id) {
    if (base === '/' || id.includes('node_modules') || !/\.(jsx?|json)$/.test(id)) return
    return code
      .replace(/(["'`])\/(img|audio)\//g, `$1${base}$2/`)
      .replace(/(["'`])\/#/g, `$1${base}#`)
  },
})

export default defineConfig({
  base,
  plugins: [basePaths(), react()],
  server: { port: 5194, strictPort: true, open: false },
})
