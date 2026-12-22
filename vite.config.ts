import { defineConfig } from 'vite'; import { art } from './src/title-art';
// The title drawing goes straight into the page, so it is there before the game has loaded.
const titleArt = { name: 'title-art', transformIndexHtml: (html: string) => html.replace('<!--art-->', art()) };
export default defineConfig({ base: './', plugins: [titleArt], build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 }, worker: { format: 'es' }, test: { include: ['tests/*.test.ts'], testTimeout: 60000 } } as any);
