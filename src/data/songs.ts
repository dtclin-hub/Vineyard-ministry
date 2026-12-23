import data from './songs.json';
import { sheetInfo } from './sheets';

export interface Song {
  /** YouTube 影片代號 */
  id: string;
  /** 網址：/songs/<slug>/ */
  slug: string;
  title: string;
  titleEn?: string;
  subtitle?: string;
  sheet?: string;
  sheetSize?: string;
  /** 樂譜上寫的調性、速度與頁數 */
  sheetInfo?: string;
  /** 歌名太長要換行時，在 / 的地方換；沒填就盡量不換行 */
  titleBreak?: string;
  /** 作者：[分工, 姓名]，照該影片說明欄填；影片沒寫就不要填 */
  credits?: Array<[role: string, name: string]>;
  /** 影片長度，ISO 8601，例如 PT4M15S */
  duration: string;
  /** YouTube 發布時間 */
  published: string;
}

export const songs = (data.songs as unknown as Song[]).map((song) => {
  const [, minutes, seconds] = song.duration.match(/PT(\d+)M(\d+)S/) ?? ['', '0', '0'];
  return {
    ...song,
    href: `/songs/${song.slug}/`,
    youtube: `https://www.youtube.com/watch?v=${song.id}`,
    cover: `https://i.ytimg.com/vi/${song.id}/maxresdefault.jpg`,
    length: `${minutes}:${seconds.padStart(2, '0')}`,
    seconds: Number(minutes) * 60 + Number(seconds),
    date: new Intl.DateTimeFormat('zh-TW', { dateStyle: 'long', timeZone: 'Australia/Brisbane' }).format(
      new Date(song.published),
    ),
    sheetFile: sheetInfo(song),
    /** 畫面上顯示的歌名：換行點是看不見的零寬空格 */
    display: (song.titleBreak ?? song.title).replaceAll('/', '\u200b'),
    creditLine: song.credits?.map(([role, name]) => `${role}：${name}`).join('，') ?? '',
  };
});
export type SongEntry = (typeof songs)[number];

export const channelUrl = data.channelUrl;
export const channelName = data.channelName;

const totalMinutes = Math.round(songs.reduce((sum, song) => sum + song.seconds, 0) / 60);
/** 全部詩歌的總長度，例如「約 2 小時 10 分鐘」 */
export const totalLength = `約 ${Math.floor(totalMinutes / 60)} 小時 ${totalMinutes % 60} 分鐘`;
