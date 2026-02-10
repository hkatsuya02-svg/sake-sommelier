export type SakeType = "junmai_daiginjo" | "daiginjo" | "junmai_ginjo" | "ginjo" | "junmai" | "honjozo" | "tokubetsu_junmai" | "tokubetsu_honjozo" | "futsushu" | "nigori" | "sparkling" | "namazake";

export type PriceRange = "budget" | "standard" | "premium" | "luxury";

export interface SakeParams {
  aroma: number;     // 香り (1-5)
  sweetness: number; // 甘さ (1-5)
  body: number;      // ボディ (1-5)
  acidity: number;   // 酸度 (1-5)
  sharpness: number; // キレ (1-5)
}

export type BottleColor = "clear" | "green" | "brown" | "blue" | "black";
export type LabelStyle = "classic" | "modern" | "minimal" | "calligraphy";

export interface Sake {
  id: string;
  name: string;
  name_en: string;
  brewery: string;
  region: string;
  type: SakeType;
  price_range: PriceRange;
  description: string;
  params: SakeParams;
  alcohol: number;
  rice_polishing_rate: number | null;
  image_url: string | null;
  tags: string[];
  bottleColor?: BottleColor;
  labelStyle?: LabelStyle;
}

export interface FoodCategory {
  id: string;
  name: string;
  name_en: string;
  icon: string;
  description: string;
  ideal_params: SakeParams;
}

export interface PairingRule {
  id: string;
  food_category_id: string;
  sake_type: SakeType;
  score_modifier: number;
  reason: string;
}

export interface PairingResult {
  sake: Sake;
  score: number;
  ideal_params: SakeParams;
  reasons: string[];
}

export const sakeTypeLabels: Record<SakeType, string> = {
  junmai_daiginjo: "純米大吟醸",
  daiginjo: "大吟醸",
  junmai_ginjo: "純米吟醸",
  ginjo: "吟醸",
  junmai: "純米",
  honjozo: "本醸造",
  tokubetsu_junmai: "特別純米",
  tokubetsu_honjozo: "特別本醸造",
  futsushu: "普通酒",
  nigori: "にごり酒",
  sparkling: "スパークリング",
  namazake: "生酒",
};

export const priceRangeLabels: Record<PriceRange, string> = {
  budget: "〜1,500円",
  standard: "1,500〜3,000円",
  premium: "3,000〜5,000円",
  luxury: "5,000円〜",
};
