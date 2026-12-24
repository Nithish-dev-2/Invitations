import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Preview URLs are explicit in index.html, including for manual deployments.
// The build targets older in-app browsers (WhatsApp/Instagram webviews on older phones) so the
// invitation never fails to start with a blank screen because of unsupported syntax.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: ['es2019', 'chrome79', 'safari13', 'firefox78', 'edge88'],
    cssTarget: ['chrome79', 'safari13'],
  },
})
