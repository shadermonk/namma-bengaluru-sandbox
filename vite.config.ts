import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 }, worker: { format: 'es' }, test: { include: ['tests/*.test.ts'], testTimeout: 60000 } } as any);
