import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vitejs.dev/config/
export default defineConfig({
    // Served from https://rehareha261.github.io/nala_rehareha/
    base: '/nala_rehareha/',
    plugins: [react()],
});
