// 詩歌播放器：點封面或卡片直接在頁面上播放；按 Ctrl/⌘ 或中鍵仍會到 YouTube。
const player = document.querySelector<HTMLElement>('[data-song-player]');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function find<T extends Element>(selector: string) {
  return player?.querySelector<T>(selector) ?? null;
}

const frame = find<HTMLElement>('[data-song-frame]');
const poster = find<HTMLAnchorElement>('[data-song-poster]');
const nowLabel = find<HTMLElement>('[data-song-status]');
const title = find<HTMLElement>('[data-song-title]');
const link = find<HTMLAnchorElement>('[data-song-link]');
const sheet = find<HTMLAnchorElement>('[data-sheet-link]');
const sheetMeta = find<HTMLElement>('[data-sheet-meta]');

/** 更新播放器旁的歌名、YouTube 連結與敬拜譜。 */
function describe(source: HTMLAnchorElement, statusText: string) {
  const { songId, songName, sheetHref, sheetFile, sheetSize } = source.dataset;
  if (nowLabel) nowLabel.textContent = statusText;
  if (title) title.textContent = `《${songName}》`;
  if (link) link.href = source.href;
  if (sheet) {
    sheet.hidden = !sheetHref;
    if (sheetHref) {
      sheet.href = sheetHref;
      sheet.download = sheetFile ?? '';
      if (sheetMeta) sheetMeta.textContent = sheetSize ? `PDF · ${sheetSize}` : 'PDF';
    }
  }
  document.querySelectorAll<HTMLElement>('.song-card').forEach((card) => {
    if (card.dataset.songId === songId) card.setAttribute('aria-current', 'true');
    else card.removeAttribute('aria-current');
  });
}

function play(source: HTMLAnchorElement) {
  const { songId, songName } = source.dataset;
  if (!frame || !songId) return;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${songId}?rel=0&autoplay=1`;
  iframe.title = `《${songName}》葡萄園原創詩歌`;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  frame.replaceChildren(iframe);
  describe(source, '正在播放');
  iframe.focus({ preventScroll: true });
  // 詩歌頁的網址跟著換，複製網址就能分享這首歌
  if (document.querySelector('[data-song-search]')) history.replaceState(null, '', `#song-${songId}`);
}

document.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const source = (event.target as Element).closest<HTMLAnchorElement>('[data-song-id]');
  if (!source || !player || !frame) return;
  event.preventDefault();
  play(source);
  if (source !== poster) {
    player.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
  }
});

// 分享的網址（/songs/#song-影片代號）：先選好那首歌，等訪客自己按播放
function selectFromHash() {
  const id = location.hash.match(/^#song-([\w-]+)$/)?.[1];
  const card = id && document.querySelector<HTMLAnchorElement>(`.song-card[data-song-id="${id}"]`);
  if (!card || !poster || !frame) return;
  Object.assign(poster.dataset, { songId: card.dataset.songId, songName: card.dataset.songName });
  for (const key of ['sheetHref', 'sheetFile', 'sheetSize'] as const) {
    if (card.dataset[key]) poster.dataset[key] = card.dataset[key];
    else delete poster.dataset[key];
  }
  poster.href = card.href;
  const cover = poster.querySelector<HTMLImageElement>('[data-song-cover]');
  if (cover) cover.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const name = poster.querySelector('[data-poster-name]');
  if (name) name.textContent = `《${card.dataset.songName}》`;
  frame.replaceChildren(poster);
  describe(card, '為你選的詩歌');
}
selectFromHash();
window.addEventListener('hashchange', selectFromHash);

// 詩歌搜尋（只在詩歌頁）
const search = document.querySelector<HTMLElement>('[data-song-search]');
const input = search?.querySelector<HTMLInputElement>('input');
if (search && input) {
  const items = [...document.querySelectorAll<HTMLElement>('[data-song-item]')];
  const result = document.querySelector<HTMLElement>('[data-song-result]');
  const empty = document.querySelector<HTMLElement>('[data-song-empty]');
  // 「祢」「袮」都當成「你」，標點與空白不影響搜尋
  const normalise = (text: string) => text.toLowerCase().replace(/[祢袮]/g, '你').replace(/[^\p{L}\p{N}]/gu, '');
  const index = items.map((item) => normalise(item.dataset.search ?? ''));
  const filter = () => {
    const query = normalise(input.value);
    let count = 0;
    items.forEach((item, position) => {
      item.hidden = !index[position].includes(query);
      if (!item.hidden) count += 1;
    });
    if (result) result.textContent = query ? `找到 ${count} 首` : '';
    if (empty) empty.hidden = count > 0;
  };
  search.hidden = false;
  input.addEventListener('input', filter);
  if (input.value) filter();
}
