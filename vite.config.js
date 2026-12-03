import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      // Page images/videos live in /public and are referenced by absolute URL;
      // leave them untouched instead of bundling them.
      template: { transformAssetUrls: false },
    }),
  ],
})
