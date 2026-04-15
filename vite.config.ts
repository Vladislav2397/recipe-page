import viteImagemin from '@vheemstra/vite-plugin-imagemin'
import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

import imageminMozjpeg from 'imagemin-mozjpeg'
import imageminPngquant from 'imagemin-pngquant'
import imageminWebp from 'imagemin-webp'
import injectHtml from 'vite-plugin-html-inject'

export default defineConfig(({ mode }) => ({
    plugins: [
        injectHtml(),
        viteImagemin({
            plugins: {
                jpg: imageminMozjpeg(),
                png: imageminPngquant(),
            },
            makeWebp: {
                plugins: {
                    jpg: imageminWebp(),
                    png: imageminWebp(),
                },
            },
        }),
        ViteImageOptimizer({}),
    ],
    build: {
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
            },
        },
        rollupOptions: {
            output: {
                chunkFileNames: 'assets/js/[name]-[hash].js',
                entryFileNames: 'assets/js/[name]-[hash].js',
                assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
            },
        },
        chunkSizeWarningLimit: 1000,
        sourcemap: false,
        cssCodeSplit: true,
        cssMinify: true,
    },
    base: mode === 'production' ? '/recipe-page/' : '/',
}))
