import { defineConfig } from 'astro/config';

const kommtBald = process.env.KOMMT_BALD === '1';

export default defineConfig({
  site: 'https://menschenwissenschaft.de',
  trailingSlash: 'always',
  srcDir: kommtBald ? './src-kommt-bald' : './src',
});
