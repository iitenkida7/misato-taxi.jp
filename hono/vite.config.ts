import { defineConfig } from 'vite'
import ssg from '@hono/vite-ssg'
import devServer from '@hono/vite-dev-server'
import tailwindcss from '@tailwindcss/vite'

const entry = './src/index.tsx'

export default defineConfig(({ mode }) => {
  // `vite build --mode client` : bundle Tailwind CSS into dist/static/style.css
  if (mode === 'client') {
    return {
      publicDir: 'public',
      plugins: [tailwindcss()],
      build: {
        emptyOutDir: false,
        copyPublicDir: true,
        // Vite 8 の既定ターゲットは新しく、range media query (`width>=48rem`) 等を出力して
        // 古い iOS Safari でレスポンシブが効かなくなるため、Vite 6 の既定と同等に固定する
        cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
        rollupOptions: {
          input: './src/style.css',
          output: {
            assetFileNames: 'static/[name][extname]',
          },
        },
      },
    }
  }

  // default : dev server + static HTML generation (SSG)
  return {
    // host:true + port 3000 to keep the existing Docker workflow (localhost:3000)
    server: { host: true, port: 3000 },
    plugins: [tailwindcss(), devServer({ entry }), ssg({ entry })],
  }
})
