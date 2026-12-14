import { defineConfig } from 'vite';

// Relative asset URLs make the build work both at the domain root and at
// https://<user>.github.io/<repository>/ on GitHub Pages.
export default defineConfig({ base: './' });
