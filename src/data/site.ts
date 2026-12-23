import site from './site.json';

/** 還有聚會沒填時間時，網站會改為請訪客來信詢問。 */
export const needsGatheringInfo = site.gatherings.some((item) => !item.time);

/** 帶主旨的寄信連結。 */
export function mailTo(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

export const askGatheringHref = mailTo('詢問聚會時間與地點');
export const askGatheringLabel = '請來信詢問';
