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
  gatherings: Gathering[];
  tagline: string;
}

export interface Gathering {
  /** 對應 src/content/ministries/ 的檔名，那一頁會顯示這個聚會的時間地點 */
  id: string;
  name: string;
  /** 還沒公布確切時間時先顯示的頻率 */
  frequency: string;
  time: string;
  place: string;
  /** 選填：Google 地圖連結 */
  mapUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
