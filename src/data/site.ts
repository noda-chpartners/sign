export const site = {
  name: "Sign",
  nameWithKana: "Sign -サイン-",
  phoneDisplay: "0985 74 5475",
  phoneHref: "tel:0985745475",
  telephone: "+81-985-74-5475",
  instagram: "https://www.instagram.com/sign.miyazaki/",
  instagramHandle: "@sign.miyazaki",
  addressLines: ["宮崎県宮崎市中央通り8-13", "パスタイムビル6F"],
  streetAddress: "中央通り8-13 パスタイムビル6F",
  station: "宮崎駅　徒歩18分",
  hours: "21:00 – 3:00",
  hoursNote: "平日・土日祝",
  closed: "不定休",
  seats: "30席",
  postalCode: "880-0002",
  mapQuery: "宮崎県宮崎市中央通り8-13パスタイムビル",
  latitude: 31.913691,
  longitude: 131.420699,
  /**
   * 公開URL。末尾のスラッシュは付けない。
   * ビルド時の環境変数 SITE があれば、そちらが優先される。
   */
  url: "https://bar-sign.pages.dev",
} as const;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export const pageTitle = "Sign -サイン-｜宮崎市中央通りパスタイムビル6Fのスナック";

export const pageDescription =
  "宮崎市中央通り、パスタイムビル6Fのスナック Sign -サイン-。21時から翌3時まで営業、30席、不定休。宮崎駅から徒歩18分。ご来店前に 0985 74 5475 へお電話ください。";

export const faqs = [
  {
    question: "営業時間は何時からですか？",
    answer: "21:00から翌3:00までです。平日も土日祝も、同じ時間に開いています。",
  },
  {
    question: "定休日はありますか？",
    answer: "定休日は不定休です。ご来店の前に、お電話（0985 74 5475）でご確認ください。",
  },
  {
    question: "場所とアクセスを教えてください。",
    answer: "宮崎県宮崎市中央通り8-13 パスタイムビル6Fです。宮崎駅から徒歩18分です。",
  },
  {
    question: "席数はどのくらいですか？",
    answer: "30席です。カウンターと、窓際のソファがあります。",
  },
  {
    question: "予約や問い合わせはできますか？",
    answer: "お問い合わせは、お電話にてお願いします。0985 74 5475（21:00–3:00）。",
  },
] as const;

export function siteOrigin(astroSite?: URL) {
  return (astroSite?.href || process.env.SITE || site.url).replace(/\/$/, "");
}
