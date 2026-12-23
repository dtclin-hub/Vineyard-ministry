import site from './site.json';
import { gatherings, missingInfo } from './site';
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

export const visitSteps = [
  { title: '輕鬆前來', copy: '不需要任何準備，也不需要先認識任何人。穿著舒適、帶著好奇的心來就可以。' },
  { title: '一同敬拜', copy: '以詩歌讚美神、一同禱告，聆聽以聖經為本的講道信息。' },
  { title: '彼此認識', copy: '聚會後歡迎留下來，與弟兄姊妹聊聊，我們很樂意認識你。' },
  { title: '繼續同行', copy: '若你想更認識信仰，我們願意陪你一起讀聖經、回答你的問題。' },
];

const whenAndWhere = [
  ...gatherings.map((item) => `${item.name}：${item.time || item.frequency}${item.place ? `，${item.place}` : ''}。`),
  missingInfo && `還沒列出的${missingInfo}，請來信 ${site.email} 詢問。`,
  '網站上的 PO Box 是郵政信箱，不是聚會地點。',
].filter(Boolean).join('');

export const visitFaqs: FaqItem[] = [
  { question: '聚會在什麼時間、什麼地點？', answer: whenAndWhere },
  {
    question: '我不是基督徒，可以參加聚會嗎？',
    answer: '非常歡迎！我們的聚會對所有人開放，無論你對信仰了解多少，都可以來看看、聽聽。',
  },
  {
    question: '第一次來需要準備什麼？',
    answer: '不需要特別準備，穿著舒適即可。有聖經可以帶來，沒有的話現場也可以借用。',
  },
  {
    question: '禱告的時候一定要開口嗎？',
    answer: '不一定。你可以安靜聆聽、在心裡與大家同心禱告，也可以提出代禱事項讓大家為你禱告。',
  },
  {
    question: '葡萄園事工教會屬於哪個宗派？',
    answer: '我們以聖經真理為根基，傳講耶穌基督十字架的救恩。若想進一步了解教會的信仰立場，歡迎在聚會後與牧者聊聊，也可以來信詢問。',
  },
  {
    question: '我想更認識耶穌，可以怎麼開始？',
    answer: '可以從參加主日崇拜或查經禱告會開始，也可以先寫信給我們，我們很樂意陪你一起讀聖經。',
  },
];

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
