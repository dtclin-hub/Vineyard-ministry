import { toSimplified } from './simplified';

// 詩歌播放器：點封面直接在頁面上播放；按 Ctrl/⌘ 或中鍵仍會開啟連結。
const player = document.querySelector<HTMLElement>('[data-song-player]');
const frame = player?.querySelector<HTMLElement>('[data-song-frame]');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function describe(source: HTMLAnchorElement) {
  const { songId, songName, songYoutube, sheetHref, sheetFile, sheetSize } = source.dataset;
  const set = (name: string, text: string) => {
    const target = player?.querySelector(`[data-${name}]`);
    if (target) target.textContent = text;
  };
  set('song-status', '正在播放');
  set('song-title', `《${songName}》`);
  set('song-credit', source.dataset.songCredits ?? '');
  set('sheet-meta', sheetSize ? `PDF，${sheetSize}` : 'PDF');
  const youtube = player?.querySelector<HTMLAnchorElement>('[data-song-link]');
  if (youtube && songYoutube) youtube.href = songYoutube;
  const cover = document.querySelector<HTMLAnchorElement>(`.song-cover[data-song-id="${songId}"]`);
  const page = player?.querySelector<HTMLAnchorElement>('[data-song-page]');
  if (page && cover) page.href = cover.href;
  const sheet = player?.querySelector<HTMLAnchorElement>('[data-sheet-link]');
  if (sheet) {
    sheet.hidden = !sheetHref;
    if (sheetHref) {
      sheet.href = sheetHref;
      sheet.download = sheetFile ?? '';
    }
  }
  document.querySelector('.song-cover[aria-current]')?.removeAttribute('aria-current');
  cover?.setAttribute('aria-current', 'true');
}

function play(source: HTMLAnchorElement) {
  const { songId, songName } = source.dataset;
  if (!frame || !songId) return;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${songId}?rel=0&autoplay=1`;
  iframe.title = `《${songName?.replace('\u200b', '')}》葡萄園原創詩歌`;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  frame.replaceChildren(iframe);
  describe(source);
  iframe.focus({ preventScroll: true });
}

document.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const source = (event.target as Element).closest<HTMLAnchorElement>('[data-song-id]');
  if (!source || !player || !frame) return;
  event.preventDefault();
  play(source);
  if (source.matches('.song-cover')) {
    player.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
  }
});

// 詩歌搜尋（只在詩歌總覽頁）
const search = document.querySelector<HTMLElement>('[data-song-search]');
const input = search?.querySelector<HTMLInputElement>('input');
if (search && input) {
  const items = [...document.querySelectorAll<HTMLElement>('[data-song-item]')];
  const result = document.querySelector<HTMLElement>('[data-song-result]');
  const empty = document.querySelector<HTMLElement>('[data-song-empty]');
  // 「祢」「袮」都當成「你」，標點與空白不影響搜尋；兩邊都轉成簡體再比對，所以繁體、簡體都找得到
  const normalise = (text: string) =>
    [...text.toLowerCase().replace(/[祢袮]/g, '你').replace(/[^\p{L}\p{N}]/gu, '')]
      .map((char) => toSimplified.get(char) ?? char)
      .join('');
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

// 分享這首歌：手機開啟系統分享選單，其他裝置複製網址
const share = document.querySelector<HTMLButtonElement>('[data-share]');
if (share) {
  const label = share.textContent;
  const canShare = matchMedia('(pointer: coarse)').matches && 'share' in navigator;
  share.removeAttribute('data-needs-js');
  share.addEventListener('click', async () => {
    const url = location.origin + location.pathname;
    try {
      if (canShare) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      share.textContent = '已複製網址';
    } catch (error) {
      // 使用者關掉分享選單不算失敗
      if ((error as Error).name === 'AbortError') return;
      share.textContent = '無法複製，請複製網址列的網址';
    }
    setTimeout(() => (share.textContent = label), 3000);
  });
}
