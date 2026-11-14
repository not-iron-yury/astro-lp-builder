export interface HeadData {
  title: string;
  description: string;
  canonical?: string;
  og?: { image?: string; type?: string };
  // ...растёт здесь, и BaseLayout/Head реагируют
}
