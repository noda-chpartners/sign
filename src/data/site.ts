export const site = {
  name: "Sign",
  nameWithKana: "Sign -サイン-",
  phoneDisplay: "0985 74 5475",
  phoneHref: "tel:0985745475",
  instagram: "https://www.instagram.com/sign.miyazaki/",
  instagramHandle: "@sign.miyazaki",
  addressLines: ["宮崎県宮崎市中央通り8-13", "パスタイムビル6F"],
  station: "宮崎駅　徒歩18分",
  hours: "21:00 – 3:00",
  hoursNote: "平日・土日祝",
  closed: "不定休",
  seats: "30席",
  postalCode: "880-0002",
  mapQuery: "宮崎県宮崎市中央通り8-13パスタイムビル",
  /**
   * 公開URL。未定のあいだは空のまま。末尾のスラッシュは付けない。
   * 例: "https://example.com"
   * ビルド時の環境変数 SITE があれば、そちらが優先される。
   */
  url: "",
} as const;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export const pageTitle = "Sign -サイン-｜宮崎市中央通りのバー";

export const pageDescription =
  "宮崎市中央通り、パスタイムビル6Fのバー Sign（サイン）。営業は21時から翌3時、30席、不定休。宮崎駅から徒歩18分。お電話 0985 74 5475。";
