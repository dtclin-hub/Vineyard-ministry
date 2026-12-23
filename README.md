# Vineyard Ministry Church | 葡萄園事工教會

葡萄園事工教會官方網站。

> 我們盼望以聖經真理為根基，傳揚耶穌基督並祂十字架的救恩，呼召人回轉歸向神，在基督裡得著新的生命。

## 技術

- [Astro](https://astro.build) 7（靜態網站）
- TypeScript、自訂 CSS
- 字型：Noto Serif TC / Noto Sans TC / LXGW WenKai TC。建置時從 Google Fonts 下載「網站實際用到的字」並放在自己的網站上（設定在 `astro.config.mjs`）；開發中新增罕用字後，重開 `npm run dev` 才會套用字型

## 開發

需要 Node.js 22.12 以上。

```bash
npm install
npm run dev      # 本機開發伺服器
npm run build    # 型別檢查並建置到 dist/
npm run lint     # ESLint
npm run preview  # 預覽建置結果
```

## 要修改內容時

| 想改的內容 | 檔案 |
| --- | --- |
| 教會名稱、事工介紹、聚會時間、地址、電話、Email | `src/data/site.json` |
| 信仰重點、「現在就可以開始」的項目、常見問題 | `src/data/content.ts`（首頁、`/beliefs/`、`/visit/` 共用） |
| 經文 | `src/data/scripture.json`（和合本；每節只存一次，各頁引用代號；`/` 標出長句可以換行的地方，不會顯示） |
| 各項事工（主日崇拜、查經與禱告、福音與關懷） | `src/content/ministries/*.md` |
| 原創詩歌清單（首頁的葡萄串、`/songs/`、每首歌的頁面） | `src/data/songs.json`：新歌加在最上面，`id` 是 YouTube 網址 `watch?v=` 後面那段，`slug` 是這首歌的網址（英文小寫加連字號，公開後不要改），`duration` 是影片長度（4 分 15 秒寫成 `PT4M15S`），`published` 是發布時間，`credits` 是作者（照影片說明欄填，沒寫就不要填），`titleBreak` 選填，用 `/` 標出歌名太長時可以換行的地方 |
| 敬拜譜 | PDF 放進 `public/sheets/`，再到 `src/data/songs.json` 那首歌加上 `"sheet"`、`"sheetSize"` 與 `"sheetInfo"`（調性、速度、頁數），詩歌頁會自動出現下載按鈕 |
| 搜尋結果的標題與說明 | 事工頁：各 `.md` 的 `seoTitle`、`seoDescription`；首頁：`src/layouts/BaseLayout.astro`；詩歌頁：`src/pages/songs/index.astro` |
| 分享到 LINE、Facebook 時的圖片 | `public/share.jpg`（1200×630） |
| 配色與間距 | `src/styles/tokens.css` |
| Logo | `src/assets/images/logo.png`；網站小圖示在 `public/favicon.png`、`public/apple-touch-icon.png` |

聚會資訊在 `site.json` 的 `gatherings`，每個聚會各自填：

- `time`：例如 `"每週日上午 10:00"`
- `place`：聚會地點，例如完整地址
- `mapUrl`：選填，Google 地圖連結
- `id`：對應的事工頁檔名，不要改

`time` 和 `place` 都填了，網站才會列出這個聚會；沒有任何聚會時，全站顯示「目前沒有實體聚會」。首頁、頁首、頁尾、`/visit/`、常見問題、搜尋結果說明與事工頁都讀這裡，不用另外改。`city` 與 `language` 是教會所在城市與使用語言，電話填入後也會自動出現。

開始實體聚會時，也請看一次 `/visit/`（聯絡我們）與事工頁，補上第一次來訪的人需要知道的事。

分享單首詩歌：每首歌都有自己的頁面，例如 `/songs/rejoice-always/`，頁面上有「分享這首歌」按鈕。

新增一項事工：在 `src/content/ministries/` 複製一個 `.md` 檔並修改內容，網站會自動產生 `/ministries/<檔名>/` 頁面並列在首頁。
