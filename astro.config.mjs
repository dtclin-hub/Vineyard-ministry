import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';

// 中文字型完整檔案很大，所以只打包網站實際用到的字。
// 每次建置都會重新掃描 src/，改文案後不需要另外處理字型；註解與簡繁對照表不會顯示，不算在內。
const glyphs = (() => {
  const chars = new Set('年月日'); // 日期由程式產生，掃描不到
  for (let code = 0x20; code < 0x7f; code += 1) chars.add(String.fromCharCode(code));
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (/\.(astro|json|md|ts)$/.test(entry.name) && entry.name !== 'simplified.ts') {
        const text = readFileSync(path, 'utf8').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?<=^|\s)\/\/.*$/gm, '');
        for (const char of text) if (char.trim()) chars.add(char);
      }
    }
  };
  walk(fileURLToPath(new URL('./src/', import.meta.url)));
  // Google Fonts 一次約收 800 字，超過會不報錯地改給整套字型（每頁多下載約 7 MB），所以先擋下來
  if (chars.size > 780) throw new Error(`網站用了 ${chars.size} 個不同的字，超過字型子集的上限 780，請把 astro.config.mjs 的字型分成兩組`);
  return [...chars];
})();
// 楷書只用在經文與英文歌名
const scriptureGlyphs = [
  ...new Set([
    ...glyphs.filter((char) => char.codePointAt(0) < 0x250 || '’‘“”–—'.includes(char)),
    ...readFileSync(new URL('./src/data/scripture.json', import.meta.url), 'utf8').replace(/\s/g, ''),
  ]),
];

export default defineConfig({
  site: 'https://vineyardministrychurch.org',
  output: 'static',
  // optimizedFallbacks 依中文字寬推算，會把載入前的英文放大約兩倍，造成頁首破版與錨點偏移，所以關掉
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Serif TC',
      cssVariable: '--font-display',
      weights: [900],
      styles: ['normal'],
      fallbacks: ['Songti TC', 'PMingLiU', 'serif'],
      optimizedFallbacks: false,
      options: { experimental: { glyphs } },
    },
    {
      provider: fontProviders.google(),
      name: 'Noto Sans TC',
      cssVariable: '--font-body',
      weights: [400, 700],
      styles: ['normal'],
      fallbacks: ['PingFang TC', 'Microsoft JhengHei', 'sans-serif'],
      optimizedFallbacks: false,
      options: { experimental: { glyphs } },
    },
    {
      provider: fontProviders.google(),
      name: 'LXGW WenKai TC',
      cssVariable: '--font-scripture',
      weights: [400],
      styles: ['normal'],
      fallbacks: ['BiauKai', 'DFKai-SB', 'serif'],
      optimizedFallbacks: false,
      options: { experimental: { glyphs: scriptureGlyphs } },
    },
  ],
});
