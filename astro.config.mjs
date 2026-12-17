import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://koushik-ambadi.github.io',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  vite: {
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4']
    }
  }
});
