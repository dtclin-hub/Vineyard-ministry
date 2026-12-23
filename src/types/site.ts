export interface SiteConfig {
  name: string;
  nameEn: string;
  description: string;
  websiteUrl: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    countryCode: string;
  };
  /** 教會所在城市與使用語言 */
  city: string;
  language: string;
  gatherings: Gathering[];
  tagline: string;
}

export interface Gathering {
  /** 對應 src/content/ministries/ 的檔名，那一頁會顯示這個聚會的時間地點 */
  id: string;
  name: string;
  /** 時間與地點都填了，網站才會列出這個聚會 */
  time: string;
  place: string;
  /** 選填：Google 地圖連結 */
  mapUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  /** 選填：把答案裡的這段文字變成連結 */
  link?: { text: string; href: string };
}
