export interface SongLike {
  title: string;
  titleEn?: string;
  sheet?: string;
  sheetSize?: string;
}

/** 敬拜譜（PDF）資訊：網址、下載檔名、檔案大小。沒有 sheet 欄位的歌回傳 undefined。 */
export function sheetInfo(song: SongLike) {
  if (!song.sheet) return undefined;
  const name = [song.title, song.titleEn, '敬拜譜'].filter(Boolean).join('-').replace(/[\\:*?"<>|/，？]/g, '');
  return { href: song.sheet, fileName: `${name}.pdf`, size: song.sheetSize ?? '' };
}
