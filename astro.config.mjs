import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';

// 中文字型完整檔案很大，所以只打包網站實際用到的字。
// 每次建置都會重新掃描 src/，改文案後不需要另外處理字型。
const glyphs = (() => {
  const chars = new Set();
  for (let code = 0x20; code < 0x7f; code += 1) chars.add(String.fromCharCode(code));
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (/\.(astro|json|md|ts)$/.test(entry.name)) {
        for (const char of readFileSync(path, 'utf8')) if (char.trim()) chars.add(char);
      }
    }
  };
  walk(fileURLToPath(new URL('./src/', import.meta.url)));
  return [...chars];
})();
const latinGlyphs = glyphs.filter((char) => char.codePointAt(0) < 0x250 || '’‘“”–—'.includes(char));

export default defineConfig({
  site: 'https://vineyardministrychurch.org',
  output: 'static',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Serif TC',
      cssVariable: '--font-display',
      weights: [700],
      styles: ['normal'],
      fallbacks: ['Songti TC', 'PMingLiU', 'serif'],
      options: { experimental: { glyphs } },
    },
    {
      provider: fontProviders.google(),
      name: 'Noto Sans TC',
      cssVariable: '--font-body',
      weights: [400, 700],
      styles: ['normal'],
      fallbacks: ['PingFang TC', 'Microsoft JhengHei', 'sans-serif'],
      options: { experimental: { glyphs } },
    },
    {
      provider: fontProviders.google(),
      name: 'Cormorant Garamond',
      cssVariable: '--font-outlier',
      weights: [500],
      styles: ['normal'],
      fallbacks: ['Georgia', 'serif'],
      options: { experimental: { glyphs: latinGlyphs } },
    },
  ],
});
