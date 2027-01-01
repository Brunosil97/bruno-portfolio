import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://brunosilvinosilva.co.uk',
  integrations: [vue(), sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
})
