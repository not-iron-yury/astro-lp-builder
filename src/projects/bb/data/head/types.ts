export interface HeadData {
  title: string;
  description: string;
  canonical: string;

  robots?: 'index, follow' | 'noindex, nofollow';
  themeColor?: string;
  og?: OgData;
}

export interface OgData {
  title?: string;
  description?: string;
  type?: string;
  locale?: 'ru_RU';

  url: string;
  imgUrl: string;
  imgAlt: string;
}
