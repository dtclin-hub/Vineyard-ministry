import site from './site.json';
import type { Gathering } from '../types/site';

const all: Gathering[] = site.gatherings;

/** 帶主旨的寄信連結。 */
export function mailTo(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

/** 每個聚會各自判斷：時間與地點都填了才算完整，缺的部分請訪客來信詢問。 */
export const gatherings = all.map((item) => {
  const missing = [!item.time && '時間', !item.place && '地點'].filter(Boolean).join('與');
  return {
    ...item,
    missing,
    complete: !missing,
    /** 時間那一行：還沒填時先寫已知的頻率 */
    when: item.time || `${item.frequency}，時間請來信詢問`,
    where: item.place || '地點請來信詢問',
    askHref: mailTo(`詢問${item.name}的${missing || '聚會資訊'}`),
  };
});
export type GatheringEntry = (typeof gatherings)[number];

/** 有任何一個聚會資料完整，就先帶訪客去看聚會資訊。 */
export const hasCompleteGathering = gatherings.some((item) => item.complete);
const missingParts = ['時間', '地點'].filter((part) => gatherings.some((item) => item.missing.includes(part)));
/** 全部聚會合起來還缺什麼：「時間與地點」「地點」，都齊了就是空字串 */
export const missingInfo = missingParts.join('與');
const incomplete = gatherings.filter((item) => !item.complete);
/** 只缺一個聚會的資料時，直接寫出是哪一個 */
export const askSubject = incomplete.length === 1 ? `${incomplete[0].name}的${missingInfo}` : `聚會${missingInfo || '資訊'}`;
export const askGatheringHref = mailTo(`詢問${askSubject}`);
