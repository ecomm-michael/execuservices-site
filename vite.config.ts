import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// For GitHub Pages previews we need a base like "/<repo-name>/".
// The GitHub Actions workflow sets BASE_PATH automatically.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
});
