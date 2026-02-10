export type Texture = "さっぱり" | "こってり" | "ねっとり" | "サクサク" | "ほくほく" | "ぷりぷり" | "もちもち" | "ふわふわ";
export type ServingTemperature = "冷たい" | "常温" | "温かい" | "熱い";
export type CookingMethod = "生" | "焼き" | "煮" | "蒸し" | "揚げ" | "炒め" | "漬け" | "燻製";

export interface DishTasteProfile {
  umami: number;      // 旨味 (1-5)
  fattiness: number;  // 脂 (1-5)
  saltiness: number;  // 塩味 (1-5)
  sweetness: number;  // 甘み (1-5)
  sourness: number;   // 酸味 (1-5)
  spiciness: number;  // 辛さ (1-5)
  bitterness: number; // 苦味 (1-5)
}

export interface DishProfile {
  id: string;
  name: string;
  categoryLarge: string;  // 大カテゴリID
  categoryMedium: string; // 中カテゴリID
  taste: DishTasteProfile;
  texture: Texture;
  servingTemperature: ServingTemperature;
  cookingMethod: CookingMethod;
  flavorDescription: string;
  imageUrl?: string;      // Unsplash画像URL
}

export interface CategoryMedium {
  id: string;
  name: string;
  parentId: string; // 大カテゴリID
}

export interface CategoryLarge {
  id: string;
  name: string;
  icon: string;     // 漢字アイコン
  gradient: string; // Tailwindグラデーント
  mediumCategories: string[]; // 中カテゴリID一覧
  imageUrl?: string; // カテゴリ背景画像
}

export type PairingPrincipleId = "wash" | "complement" | "contrast" | "refresh" | "temperature_match" | "cut_spice" | "aroma_harmony" | "texture_match";

export interface PairingPrinciple {
  id: PairingPrincipleId;
  name: string;
  description: string;
  explanation: string;
}

export interface PairingMatch {
  principleId: PairingPrincipleId;
  principleName: string;
  explanation: string; // 料理×酒に特化した説明
}

export interface DishPairingResult {
  sake: import("@/types/sake").Sake;
  score: number;
  matches: PairingMatch[];
  individualExplanation: string; // この酒がこの料理に合う理由
}

export interface DishPairingResponse {
  dish: DishProfile;
  categoryLarge: CategoryLarge;
  categoryMedium: CategoryMedium;
  idealSakeDescription: string;
  results: DishPairingResult[];
}
