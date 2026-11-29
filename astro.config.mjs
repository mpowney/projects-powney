import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({ site: 'https://projects.powney.au', output: 'static', integrations: [react()] });
