// @ts-check
import { defineConfig } from 'astro/config';

/*
 * 部署地址（GitHub Pages）：
 *   SITE: https://voices-archive.github.io
 *   BASE: /voices-for-liang-jiecai   （仓库名；绑定自定义域名时改回 '/'）
 */
const SITE = 'https://voices-archive.github.io';
const BASE = '/voices-for-liang-jiecai';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  i18n: {
    locales: ['zh', 'en'],
    defaultLocale: 'zh',
    routing: { prefixDefaultLocale: false }, // 中文在 /，英文在 /en/
  },
});
