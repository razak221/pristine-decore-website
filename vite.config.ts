import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// Plugin to resolve figma assets
function figmaAssetPlugin() {
  return {
    name: 'figma-asset-plugin',
    enforce: 'pre' as const,
    resolveId(id: string) {
      const match = id.match(/([a-f0-9]{40}\.png)$/);
      if (match) {
        return path.resolve(__dirname, 'src/assets', match[1]);
      }
    }
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    figmaAssetPlugin(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  build: {
    // Minify with terser for smaller bundles
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,   // Remove console.logs in production
        drop_debugger: true,
      },
    },
    // Warn if any chunk exceeds 400KB
    chunkSizeWarningLimit: 400,
    // Inline small assets directly into HTML (saves HTTP requests)
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Split vendor libraries into separate chunks (better caching)
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('react-globe.gl') ||
              id.includes('globe.gl') ||
              id.includes('three-globe') ||
              id.includes('three-render-objects') ||
              id.includes('/three/') ||
              id.includes('react-kapsule') ||
              id.includes('/kapsule/') ||
              id.includes('/d3-') ||
              id.includes('@tweenjs') ||
              id.includes('accessor-fn') ||
              id.includes('h3-js') ||
              id.includes('tinycolor2') ||
              id.includes('three-conic-polygon-geometry') ||
              id.includes('three-geojson-geometry') ||
              id.includes('three-slippy-map-globe') ||
              id.includes('float-tooltip') ||
              id.includes('polished') ||
              id.includes('frame-ticker') ||
              id.includes('data-bind-mapper') ||
              id.includes('index-array-by')
            ) {
              return 'globe';
            }
            // Heavy animation library in its own chunk
            if (id.includes('motion') || id.includes('framer')) {
              return 'motion';
            }
            // Supabase in its own chunk
            if (id.includes('supabase')) {
              return 'supabase';
            }
            if (id.includes('react-router')) {
              return 'router';
            }
            if (id.includes('lucide-react')) {
              return 'icons';
            }
            if (id.includes('@radix-ui') || id.includes('sonner')) {
              return 'ui';
            }
            // All other node_modules together
            return 'vendor';
          }
        },
      },
    },
  },
})
