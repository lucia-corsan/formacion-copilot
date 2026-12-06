import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://lucia-corsan.github.io',
  base: '/formacion-copilot',
  integrations: [react()],
});
