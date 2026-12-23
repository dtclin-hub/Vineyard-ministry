import site from './site.json';
import type { Gathering } from '../types/site';

const all: Gathering[] = site.gatherings;

/** 帶主旨的寄信連結。 */
export function mailTo(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

/** 時間與地點都填了，才算已經開始的實體聚會。 */
export const openGatherings = all.filter((item) => item.time && item.place);
export const hasGathering = openGatherings.length > 0;

/** 沒有實體聚會時，全站都用這一句 */
export const noGathering = '目前沒有實體聚會';

export const contactHref = mailTo('來自網站的問候');
export const prayerHref = mailTo('代禱事項');
export const questionHref = mailTo('信仰問題');
export const givingHref = mailTo('自由奉獻');
