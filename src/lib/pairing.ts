import { Sake, SakeParams, FoodCategory, PairingResult, PairingRule } from "@/types/sake";
import { DishProfile, DishPairingResult, PairingMatch, PairingPrincipleId } from "@/types/dish";
import { getAllDishes } from "@/lib/dish";
import { getAllFoodCategories } from "@/lib/food";

// =====================
// Pairing Principles
// =====================

interface PrincipleRule {
  id: PairingPrincipleId;
  name: string;
  description: string;
  condition: (dish: DishProfile) => boolean;
  sakeScorer: (sake: Sake, dish: DishProfile) => number; // 0-20 bonus
  explanationTemplate: (dish: DishProfile, sake: Sake) => string;
}

const PAIRING_PRINCIPLES: PrincipleRule[] = [
  {
    id: "wash",
    name: "洗い流し",
    description: "脂っこい料理の口の中をさっぱりリセットする",
    condition: (dish) => dish.taste.fattiness >= 4,
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.acidity >= 3) score += 8;
      if (sake.params.sharpness >= 4) score += 7;
      if (sake.params.body <= 3) score += 5;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${dish.name}の脂をさっぱりとリセットする${sake.params.acidity >= 4 ? "しっかりとした酸味" : "程よい酸味"}と${sake.params.sharpness >= 4 ? "キレの良さ" : "すっきり感"}。次の一口をまた美味しくしてくれます。`,
  },
  {
    id: "complement",
    name: "同調",
    description: "料理と酒の共通の旨味で味わいを深める",
    condition: (dish) => dish.taste.umami >= 4,
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.body >= 3) score += 8;
      if (sake.params.sweetness >= 3) score += 5;
      if (sake.params.aroma >= 3) score += 4;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${dish.name}の濃厚な旨味と、${sake.name}の${sake.params.body >= 4 ? "しっかりしたボディ" : "ふくよかな旨味"}が重なり合い、味わいに奥行きが生まれます。`,
  },
  {
    id: "contrast",
    name: "対比",
    description: "料理にない要素を酒で補い、味を完成させる",
    condition: (dish) => dish.taste.sweetness <= 2 && dish.taste.saltiness >= 3,
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.sweetness >= 3) score += 10;
      if (sake.params.aroma >= 3) score += 5;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${dish.name}の塩気に対して、${sake.name}の${sake.params.sweetness >= 4 ? "豊かな甘み" : "ほのかな甘み"}がバランスを整え、味の調和が生まれます。`,
  },
  {
    id: "refresh",
    name: "リフレッシュ",
    description: "繊細な素材の味を邪魔せず引き立てる",
    condition: (dish) => dish.taste.umami <= 3 && dish.taste.fattiness <= 2,
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.aroma <= 3) score += 7;
      if (sake.params.body <= 2) score += 7;
      if (sake.params.sharpness >= 4) score += 6;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${dish.name}の繊細な味わいを、${sake.name}の${sake.params.body <= 2 ? "軽やかな口当たり" : "穏やかな味わい"}がそっと引き立てます。素材の持ち味を邪魔しません。`,
  },
  {
    id: "temperature_match",
    name: "温度の調和",
    description: "料理と酒の温度帯を合わせて一体感を",
    condition: (dish) => dish.servingTemperature === "熱い",
    sakeScorer: (sake) => {
      let score = 0;
      // 燗向きの酒 = ボディがあり、酸味もある
      if (sake.params.body >= 3) score += 6;
      if (sake.params.acidity >= 3) score += 5;
      if (sake.params.sweetness >= 2) score += 4;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `熱々の${dish.name}には、温めて美味しい${sake.name}を。${sake.params.body >= 4 ? "しっかりしたボディが燗でさらに広がり" : "旨味が温度で引き出され"}、料理と酒が一体となった心地よさが生まれます。`,
  },
  {
    id: "cut_spice",
    name: "辛味の緩和",
    description: "辛い料理の刺激をまろやかにする",
    condition: (dish) => dish.taste.spiciness >= 3,
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.sweetness >= 3) score += 8;
      if (sake.alcohol <= 15) score += 5;
      if (sake.params.body <= 3) score += 4;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${dish.name}の辛さを、${sake.name}の${sake.params.sweetness >= 4 ? "しっかりした甘み" : "やさしい甘み"}がやわらげます。${sake.alcohol <= 14 ? "低アルコールなので辛さと喧嘩せず、" : ""}料理の旨味を引き出してくれます。`,
  },
  {
    id: "aroma_harmony",
    name: "香りの調和",
    description: "華やかな香りで料理の印象を変える",
    condition: (dish) => dish.cookingMethod === "生" || dish.taste.sweetness >= 3,
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.aroma >= 4) score += 10;
      if (sake.params.sweetness >= 3) score += 5;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${sake.name}の${sake.params.aroma >= 5 ? "華やかな吟醸香" : "フルーティーな香り"}が、${dish.name}に上品な彩りを添えます。食事の印象がぐっと華やかに。`,
  },
  {
    id: "texture_match",
    name: "食感の調和",
    description: "料理の食感と酒の口当たりを合わせる",
    condition: (dish) => dish.texture === "サクサク" || dish.texture === "ぷりぷり",
    sakeScorer: (sake) => {
      let score = 0;
      if (sake.params.sharpness >= 4) score += 8;
      if (sake.params.acidity >= 3) score += 5;
      if (sake.params.body <= 3) score += 4;
      return score;
    },
    explanationTemplate: (dish, sake) =>
      `${dish.texture}の${dish.name}には、${sake.params.sharpness >= 4 ? "キレの良い" : "すっきりした"}${sake.name}が好相性。食感のコントラストが楽しい組み合わせです。`,
  },
];

// =====================
// Dish-based Pairing
// =====================

function deriveIdealSakeParams(dish: DishProfile): SakeParams {
  const t = dish.taste;

  // 旨味が強い料理 → ボディのある酒
  const body = Math.min(5, Math.max(1, Math.round(t.umami * 0.6 + t.fattiness * 0.4)));
  // 脂っこい → 酸味で洗う
  const acidity = Math.min(5, Math.max(1, Math.round(t.fattiness * 0.5 + t.spiciness * 0.2 + 1.5)));
  // 塩辛い → 甘みで対比
  const sweetness = Math.min(5, Math.max(1, Math.round(
    t.saltiness >= 3 ? 3.5 - t.saltiness * 0.1 + t.sweetness * 0.3 : 2 + t.sweetness * 0.3
  )));
  // 繊細な料理 → 穏やかな香り、力強い → 華やか
  const aroma = Math.min(5, Math.max(1, Math.round(
    t.umami <= 2 ? 2 : t.umami * 0.4 + t.sweetness * 0.3 + 1
  )));
  // 脂や辛味 → キレが必要
  const sharpness = Math.min(5, Math.max(1, Math.round(t.fattiness * 0.4 + t.spiciness * 0.3 + 1.5)));

  return { aroma, sweetness, body, acidity, sharpness };
}

export function getDishPairingResults(
  sakeList: Sake[],
  dish: DishProfile,
  limit = 5
): DishPairingResult[] {
  const idealParams = deriveIdealSakeParams(dish);

  return sakeList
    .map((sake) => {
      // Base score from parameter distance
      let baseScore = calculateParamScore(sake.params, idealParams);

      // Principle bonuses
      const matches: PairingMatch[] = [];
      let principleBonus = 0;

      for (const principle of PAIRING_PRINCIPLES) {
        if (principle.condition(dish)) {
          const bonus = principle.sakeScorer(sake, dish);
          if (bonus >= 10) {
            principleBonus += bonus;
            matches.push({
              principleId: principle.id,
              principleName: principle.name,
              explanation: principle.explanationTemplate(dish, sake),
            });
          }
        }
      }

      // Combine: base (0-100) + principle bonus (scaled)
      const totalScore = Math.min(100, baseScore * 0.6 + Math.min(40, principleBonus));

      // Generate individual explanation
      const topMatches = matches.slice(0, 2);
      const individualExplanation = topMatches.length > 0
        ? topMatches.map((m) => m.explanation).join(" ")
        : `${sake.name}のバランスの取れた味わいが${dish.name}を引き立てます。`;

      return { sake, score: Math.round(totalScore), matches, individualExplanation };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function calculateParamScore(sakeParams: SakeParams, idealParams: SakeParams): number {
  const keys: (keyof SakeParams)[] = ["aroma", "sweetness", "body", "acidity", "sharpness"];
  const weights: Record<keyof SakeParams, number> = {
    aroma: 1.0, sweetness: 1.2, body: 1.3, acidity: 1.1, sharpness: 1.0,
  };

  let weightedDiff = 0;
  let totalWeight = 0;

  for (const key of keys) {
    const diff = Math.abs(sakeParams[key] - idealParams[key]);
    weightedDiff += diff * weights[key];
    totalWeight += weights[key];
  }

  return (1 - weightedDiff / totalWeight / 4) * 100;
}

export function getIdealSakeDescription(dish: DishProfile): string {
  const params = deriveIdealSakeParams(dish);
  const parts: string[] = [];

  if (params.body >= 4) parts.push("しっかりしたボディ");
  else if (params.body <= 2) parts.push("軽やかな口当たり");
  else parts.push("中程度のボディ");

  if (params.acidity >= 4) parts.push("しっかりした酸味");
  else if (params.acidity >= 3) parts.push("程よい酸味");

  if (params.aroma >= 4) parts.push("華やかな香り");
  else if (params.aroma <= 2) parts.push("穏やかな香り");

  if (params.sharpness >= 4) parts.push("キレの良さ");
  if (params.sweetness >= 4) parts.push("ほのかな甘み");

  const tempRec = dish.servingTemperature === "熱い" ? "燗酒〜常温"
    : dish.servingTemperature === "冷たい" ? "冷酒"
    : "冷酒〜常温";

  return `${parts.join("、")}がある日本酒がおすすめ。温度帯は${tempRec}で。`;
}

export function deriveIdealParams(dish: DishProfile): SakeParams {
  return deriveIdealSakeParams(dish);
}

// =====================
// Text → Dish search
// =====================

export async function guessDishFromText(text: string): Promise<DishProfile | null> {
  const dishes = await getAllDishes();

  // Exact name match
  const exact = dishes.find((d) => text.includes(d.name));
  if (exact) return exact;

  // Keyword match
  const keywords: [string, string][] = [
    ["マグロ", "maguro_akami_sashimi"], ["鯛", "tai_sashimi"], ["サーモン", "salmon_sashimi"],
    ["大トロ", "otoro_sashimi"], ["〆鯖", "shimesaba"],
    ["鰤", "buri_teriyaki"], ["ブリ", "buri_teriyaki"],
    ["鮭", "sake_shioyaki"], ["秋刀魚", "sanma_shioyaki"], ["さんま", "sanma_shioyaki"],
    ["鰻", "unagi_kabayaki"], ["うなぎ", "unagi_kabayaki"],
    ["金目鯛", "kinme_nitsuke"], ["鯖の味噌", "saba_misoni"],
    ["干物", "aji_himono"], ["ほっけ", "hokke_himono"],
    ["寿司", "nigiri_moriawase"], ["いくら", "ikura_sushi"],
    ["帆立", "hotate_sashimi"], ["ホタテ", "hotate_sashimi"],
    ["サザエ", "sazae_tsuboyaki"],
    ["甘エビ", "ebi_sashimi"], ["カニ", "kani_yude"], ["蟹", "kani_yude"],
    ["すき焼き", "sukiyaki"], ["ステーキ", "wagyu_steak"],
    ["牛しゃぶ", "gyu_shabu"], ["牛すじ", "gyusuji_nikomi"],
    ["とんかつ", "tonkatsu"], ["トンカツ", "tonkatsu"],
    ["角煮", "buta_kakuni"], ["生姜焼き", "butabara_shogayaki"],
    ["親子丼", "oyakodon"], ["チキン南蛮", "tori_nanban"], ["水炊き", "mizutaki_chicken"],
    ["鹿", "shika_roast"], ["牡丹鍋", "botan_nabe"], ["猪", "botan_nabe"],
    ["天ぷら", "ebi_tempura"], ["天婦羅", "ebi_tempura"],
    ["牡蠣フライ", "kaki_fry"], ["カキフライ", "kaki_fry"],
    ["鯵フライ", "aji_fry"], ["アジフライ", "aji_fry"],
    ["エビフライ", "ebi_fry"],
    ["唐揚げ", "tori_karaage"], ["から揚げ", "tori_karaage"],
    ["竜田揚げ", "tatsutaage"],
    ["おでん", "oden"], ["しゃぶしゃぶ", "buta_shabu"],
    ["もつ鍋", "motsu_nabe"],
    ["筑前煮", "chikuzenni"], ["肉じゃが", "nikujaga"],
    ["茶碗蒸し", "chawanmushi"],
    ["冷奴", "hiyayakko"], ["揚げ出し", "agedashi_tofu"],
    ["枝豆", "edamame"],
    ["ぬか漬け", "nukazuke"], ["漬物", "nukazuke"],
    ["酢の物", "tako_sunomono"],
    ["焼き鳥", "yakitori_tare"], ["焼鳥", "yakitori_tare"],
    ["カマンベール", "camembert"], ["チーズ", "camembert"],
    ["ゴルゴンゾーラ", "gorgonzola"],
    ["ペペロンチーノ", "peperoncino"], ["カルボナーラ", "carbonara"],
    ["パスタ", "vongole"], ["グラタン", "gratin"],
    ["餃子", "yaki_gyoza"], ["焼売", "shumai"],
    ["麻婆豆腐", "mapo_tofu"], ["マーボー", "mapo_tofu"],
    ["回鍋肉", "hoikoro"], ["ホイコーロー", "hoikoro"],
    ["エビチリ", "ebi_chili"], ["八宝菜", "happosai"],
    ["羊羹", "yokan"], ["大福", "daifuku"], ["抹茶", "matcha_sweets"],
    ["チョコ", "dark_chocolate"],
    ["キムチ", "hakusai_kimchi"], ["サムギョプサル", "samgyeopsal"],
    ["カルビ", "yakiniku_kalbi"], ["焼肉", "yakiniku_kalbi"],
    ["チヂミ", "jijimi"], ["キムチチゲ", "kimchi_jjigae"],
    ["スンドゥブ", "sundubu"],
    ["刺身", "maguro_akami_sashimi"], ["刺し身", "maguro_akami_sashimi"],
  ];

  for (const [keyword, dishId] of keywords) {
    if (text.includes(keyword)) {
      return dishes.find((d) => d.id === dishId) || null;
    }
  }

  return null;
}

// =====================
// Legacy: Category-based pairing (kept for backward compat)
// =====================

const paramWeights: Record<keyof SakeParams, number> = {
  aroma: 1.0, sweetness: 1.2, body: 1.3, acidity: 1.1, sharpness: 1.0,
};

export function calculateMatchScore(
  sakeParams: SakeParams,
  idealParams: SakeParams,
  pairingRules?: PairingRule[],
  sakeType?: string
): number {
  const keys: (keyof SakeParams)[] = ["aroma", "sweetness", "body", "acidity", "sharpness"];
  let weightedDiff = 0;
  let totalWeight = 0;
  for (const key of keys) {
    weightedDiff += Math.abs(sakeParams[key] - idealParams[key]) * paramWeights[key];
    totalWeight += paramWeights[key];
  }
  let score = (1 - weightedDiff / totalWeight / 4) * 100;
  if (pairingRules && sakeType) {
    for (const rule of pairingRules) {
      if (rule.sake_type === sakeType) score += rule.score_modifier;
    }
  }
  return Math.max(0, Math.min(100, score));
}

export function generatePairingReasons(
  sakeParams: SakeParams,
  idealParams: SakeParams,
  sakeName: string,
  categoryName: string
): string[] {
  const reasons: string[] = [];
  const keys: (keyof SakeParams)[] = ["aroma", "sweetness", "body", "acidity", "sharpness"];
  const labels: Record<keyof SakeParams, string> = {
    aroma: "香り", sweetness: "甘さ", body: "ボディ", acidity: "酸度", sharpness: "キレ",
  };
  const good: string[] = [];
  const ok: string[] = [];
  for (const key of keys) {
    const diff = Math.abs(sakeParams[key] - idealParams[key]);
    if (diff === 0) good.push(labels[key]);
    else if (diff === 1) ok.push(labels[key]);
  }
  if (good.length > 0) reasons.push(`${good.join("・")}が${categoryName}に最適`);
  if (ok.length > 0) reasons.push(`${ok.join("・")}も好相性`);
  if (reasons.length === 0) reasons.push(`${sakeName}の個性的な味わいが新しい組み合わせを楽しめます`);
  return reasons;
}

export function getPairingResults(
  sakeList: Sake[],
  category: FoodCategory,
  pairingRules?: PairingRule[],
  limit = 10
): PairingResult[] {
  const categoryRules = pairingRules?.filter((r) => r.food_category_id === category.id);
  return sakeList
    .map((sake) => ({
      sake,
      score: calculateMatchScore(sake.params, category.ideal_params, categoryRules, sake.type),
      ideal_params: category.ideal_params,
      reasons: generatePairingReasons(sake.params, category.ideal_params, sake.name, category.name),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export async function guessCategoryFromText(text: string): Promise<FoodCategory | null> {
  const mapping: Record<string, string> = {
    "刺身": "sashimi", "寿司": "sashimi", "焼き魚": "grilled_fish",
    "煮物": "nimono", "天ぷら": "agemono", "唐揚げ": "agemono",
    "焼肉": "meat", "ステーキ": "meat", "鍋": "nabe",
    "チーズ": "cheese", "和菓子": "wagashi", "餃子": "chinese",
    "パスタ": "italian", "ピザ": "italian",
  };
  for (const [keyword, catId] of Object.entries(mapping)) {
    if (text.includes(keyword)) {
      const categories = await getAllFoodCategories();
      return categories.find((c) => c.id === catId) || null;
    }
  }
  return null;
}
