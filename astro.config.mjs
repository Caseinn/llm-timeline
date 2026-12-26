import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const fallbackSite = 'https://llm-timeline.ditorifki.my.id';
const site = process.env.SITE_URL ?? fallbackSite;

export default defineConfig({
	site,

	integrations: [
		react(),
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname;
				return !pathname.startsWith('/404') && !pathname.startsWith('/data/');
			},
		}),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
