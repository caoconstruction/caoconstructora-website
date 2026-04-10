import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://caoconstructora.com',
	prefetch: {
		prefetchAll: false,
		defaultStrategy: 'hover',
	},
	integrations: [mdx(), sitemap(), tailwind({
		configFile: './tailwind.config.cjs'
	})],
});
