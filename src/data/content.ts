import site from './site.json';
import { hasGathering, noGathering, openGatherings, prayerHref, questionHref } from './site';
import { songs } from './songs';
import type { FaqItem } from '../types/site';
import type { Song } from './songs';

type VerseId = keyof typeof import('./scripture.json');

export const beliefs: Array<{ id: string; title: string; copy: string; verses: VerseId[] }> = [
  {
    id: 'scripture',
    title: '聖經真理',
    copy: '我們相信聖經是神所默示的話語，是信仰與生活最高的準則，也是教會一切事工的根基。',
    verses: ['2-timothy-3-16'],
  },
  {
    id: 'cross',
    title: '十字架的救恩',
    copy: '耶穌基督為我們的罪死在十字架上，第三天復活。救恩是神白白的恩典，不是靠行為賺取。',
    verses: ['1-corinthians-15-3', 'ephesians-2-8'],
  },
  {
    id: 'repentance',
    title: '回轉歸向神',
    copy: '神呼召每一個人悔改，離開罪惡、轉向祂。凡接待祂、信祂名的人，就有權柄作神的兒女。',
    verses: ['john-1-12'],
  },
  {
    id: 'new-life',
    title: '基督裡的新生命',
    copy: '若有人在基督裡，他就是新造的人。我們盼望與你一同在主裡扎根成長、結出果子。',
    verses: ['2-corinthians-5-17'],
  },
];

/** 現在就能做的事（首頁與 /visit/ 共用） */
export const nextSteps = [
  { title: '聽原創詩歌', href: '/songs/', copy: `${songs.length} 首敬拜詩歌，在網站上就可以聽。` },
  { title: '下載敬拜譜', href: '/songs/#sheets', copy: '歡迎其他教會與敬拜團使用，也歡迎自由奉獻。' },
  { title: '問信仰問題', href: questionHref, copy: '不是基督徒也歡迎。把你的疑問寫信告訴我們。' },
  { title: '請我們代禱', href: prayerHref, copy: '把需要代禱的事寫信告訴我們，只寫你願意分享的部分就好。' },
];

const poBoxNote = '網站上的 PO Box 是郵政信箱，不是聚會地點。';

export const visitFaqs: FaqItem[] = [
  {
    question: '現在有實體聚會嗎？',
    answer: hasGathering
      ? `有。${openGatherings.map((item) => `${item.name}：${item.time}，${item.place}。`).join('')}${poBoxNote}`
      : `${noGathering}。你可以先在網站上聽詩歌、下載敬拜譜，有問題或需要代禱，歡迎寫信到 ${site.email}。${poBoxNote}`,
  },
  {
    question: '教會在哪裡？使用什麼語言？',
    answer: `我們在${site.city}，使用${site.language}。`,
  },
  {
    question: '葡萄園事工教會屬於哪個宗派？',
    answer: '我們是獨立教會，不隸屬於國際的 Vineyard（葡萄園）教會運動。我們以聖經真理為根基，傳講耶穌基督十字架的救恩，信仰立場可以看「我們的信仰」。',
    link: { text: '我們的信仰', href: '/beliefs/' },
  },
  {
    question: '其他教會可以使用你們的敬拜譜嗎？',
    answer: '可以，歡迎下載使用，也歡迎自由奉獻。奉獻完全出於自願，不奉獻一樣可以使用；想奉獻的話，請寫信詢問方式。',
  },
  {
    question: '我想更認識耶穌，可以怎麼開始？',
    answer: '可以從讀聖經開始，也可以先看看我們的信仰與相關經文。讀到不明白的地方，歡迎寫信問我們。',
    link: { text: '我們的信仰與相關經文', href: '/beliefs/' },
  },
];

/** 事工頁的第一題：這個聚會現在有沒有。沒有對應聚會的事工不會出現 */
export const gatheringFaq = (id: string): FaqItem[] => {
  const item = site.gatherings.find((entry) => entry.id === id);
  if (!item) return [];
  const open = openGatherings.find((entry) => entry.id === id);
  return [{
    question: `現在可以參加${item.name}嗎？`,
    answer: open ? `可以，歡迎你來。時間：${open.time}，地點：${open.place}。` : `目前沒有實體的${item.name}。你可以先在網站上聽詩歌，有問題或需要代禱，歡迎寫信給我們。`,
  }];
};

export const faqSchema = (items: FaqItem[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

export const breadcrumbSchema = (items: Array<[name: string, path: string]>) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${site.websiteUrl}${path}`,
  })),
});

const lyricRoles = ['詞曲', '作詞', '原詞', '改編詞'];
const musicRoles = ['詞曲', '作曲'];

/** 詞曲作者的結構化資料，只列影片說明有寫的人。 */
export const compositionSchema = (song: Pick<Song, 'title' | 'credits'>) => {
  const people = (roles: string[]) => [
    ...new Set((song.credits ?? []).filter(([role]) => roles.includes(role)).flatMap(([, name]) => name.split('、'))),
  ].map((name) => (name === site.name ? { '@id': `${site.websiteUrl}/#church` } : { '@type': 'Person', name }));
  const lyricist = people(lyricRoles);
  const composer = people(musicRoles);
  if (!lyricist.length && !composer.length) return {};
  return {
    recordingOf: {
      '@type': 'MusicComposition',
      name: song.title,
      ...(lyricist.length && { lyricist }),
      ...(composer.length && { composer }),
    },
  };
};
