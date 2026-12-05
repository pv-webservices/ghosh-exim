import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const { SITE_URL } = { ...loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), ''), ...process.env };

export default defineConfig({
  site: SITE_URL || undefined,
  publicDir: './public/site',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
});
