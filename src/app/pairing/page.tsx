"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect, useCallback } from "react";
import { RadarChart } from "@/components/RadarChart";
import { SakeBottle } from "@/components/SakeBottle";
import { Sake, SakeParams, FoodCategory, PairingResult, sakeTypeLabels, priceRangeLabels } from "@/types/sake";
import { DishProfile, CategoryLarge, CategoryMedium, PairingMatch, DishTasteProfile } from "@/types/dish";
import {
  ArrowLeft, MessageCircle, Loader2, ChevronRight,
  MapPin, Wine, Star, Lightbulb, Flame, Droplets, ArrowRight
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

// Dish taste radar (7 axes)
const dishTasteLabels: Record<keyof DishTasteProfile, string> = {
  umami: "旨味",
  fattiness: "脂",
  saltiness: "塩味",
  sweetness: "甘み",
  sourness: "酸味",
  spiciness: "辛さ",
  bitterness: "苦味",
};

function DishTasteChart({ taste }: { taste: DishTasteProfile }) {
  const data = (Object.keys(dishTasteLabels) as (keyof DishTasteProfile)[]).map((key) => ({
    param: dishTasteLabels[key],
    value: taste[key],
  }));

  return (
    <div className="w-full h-[240px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="rgba(44,24,16,0.1)" />
          <PolarAngleAxis
            dataKey="param"
            tick={{ fontSize: 11, fill: "#4A3728" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 5]}
            tick={false}
            tickCount={6}
            axisLine={false}
          />
          <Radar
            dataKey="value"
            stroke="#8B6914"
            fill="#8B6914"
            fillOpacity={0.2}
            strokeWidth={2}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Principle icon mapping
function PrincipleIcon({ id }: { id: string }) {
  switch (id) {
    case "wash": return <Droplets className="w-4 h-4" />;
    case "complement": return <Star className="w-4 h-4" />;
    case "temperature_match": return <Flame className="w-4 h-4" />;
    default: return <Lightbulb className="w-4 h-4" />;
  }
}

// Dish-based result type from API
interface DishApiResult {
  sake: Sake;
  score: number;
  matches: PairingMatch[];
  individualExplanation: string;
}

interface DishApiResponse {
  mode: "dish";
  dish: DishProfile;
  categoryLarge: CategoryLarge;
  categoryMedium: CategoryMedium;
  idealDescription: string;
  idealParams: SakeParams;
  results: DishApiResult[];
  guessed?: boolean;
}

interface CategoryApiResponse {
  mode: "category";
  category: FoodCategory;
  results: PairingResult[];
  guessed?: boolean;
}

type ApiResponse = DishApiResponse | CategoryApiResponse;

function PairingContent() {
  const searchParams = useSearchParams();
  const dishId = searchParams.get("dish");
  const categoryId = searchParams.get("category");
  const query = searchParams.get("q");

  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedSake, setExpandedSake] = useState<string | null>(null);

  const fetchPairing = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (dishId) params.set("dish", dishId);
      else if (categoryId) params.set("category", categoryId);
      else if (query) params.set("q", query);

      const res = await fetch(`/api/pairing?${params.toString()}`);
      if (!res.ok) {
        setError(query ? `「${query}」に該当する料理が見つかりませんでした。` : "データの取得に失敗しました。");
        return;
      }
      const json = await res.json();
      setData(json);
      if (json.results?.[0]?.sake) {
        setExpandedSake(json.results[0].sake.id);
      }
    } catch {
      setError("通信エラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }, [dishId, categoryId, query]);

  useEffect(() => {
    fetchPairing();
  }, [fetchPairing]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-gold mx-auto mb-4" />
          <p className="text-sumi-muted/60 text-sm">ペアリングを分析中...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <p className="text-sumi-muted mb-6">{error || "データが見つかりません。"}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light text-sm transition-colors border-b border-gold/20 hover:border-gold/50 pb-1"
          >
            <ArrowLeft className="w-4 h-4" />
            トップに戻る
          </Link>
        </div>
      </div>
    );
  }

  if (data.mode === "dish") {
    return <DishPairingView data={data} expandedSake={expandedSake} setExpandedSake={setExpandedSake} />;
  }

  return <CategoryPairingView data={data} />;
}

// ===========================
// Dish-based Pairing View
// ===========================

function DishPairingView({
  data,
  expandedSake,
  setExpandedSake,
}: {
  data: DishApiResponse;
  expandedSake: string | null;
  setExpandedSake: (id: string | null) => void;
}) {
  const { dish, categoryLarge, categoryMedium, idealDescription, idealParams, results } = data;
  const [heroImgError, setHeroImgError] = useState(false);

  // Collect unique principles across all results
  const allPrinciples = new Map<string, PairingMatch>();
  for (const r of results) {
    for (const m of r.matches) {
      if (!allPrinciples.has(m.principleId)) {
        allPrinciples.set(m.principleId, m);
      }
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero with dish image */}
      <div className="relative h-[300px] md:h-[400px] overflow-hidden">
        {dish.imageUrl && !heroImgError ? (
          <Image
            src={dish.imageUrl.replace("w=400&h=300", "w=1200&h=600")}
            alt={dish.name}
            fill
            className="object-cover"
            priority
            onError={() => setHeroImgError(true)}
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-wood-base to-wood-warm" />
        )}
        {/* Overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        {/* Content over hero */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 max-w-4xl mx-auto">
          <Link
            href="/"
            className="absolute top-6 left-6 md:top-10 md:left-10 inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            戻る
          </Link>

          <div className="mb-2">
            <div className="flex items-center gap-1.5 text-xs mb-3">
              {categoryLarge && (
                <>
                  <span className="text-white/50">{categoryLarge.icon}</span>
                  <span className="text-white/50">{categoryLarge.name}</span>
                  <ChevronRight className="w-3 h-3 text-white/30" />
                </>
              )}
              {categoryMedium && (
                <>
                  <span className="text-white/50">{categoryMedium.name}</span>
                  <ChevronRight className="w-3 h-3 text-white/30" />
                </>
              )}
              <span className="text-gold-pale">{dish.name}</span>
            </div>

            <h1 className="font-serif text-3xl md:text-5xl text-white font-bold mb-3">
              {dish.name}
            </h1>
            <p className="text-white/60 text-sm md:text-base max-w-lg leading-relaxed">
              {dish.flavorDescription}
            </p>
            {data.guessed && (
              <p className="text-gold-pale/60 text-xs mt-2">テキスト入力から料理を推定しました</p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Dish Profile Card */}
        <section className="glass-card p-6 md:p-8 mb-8">
          <h2 className="font-serif text-lg text-sumi mb-5 flex items-center gap-2">
            <span className="w-1 h-5 bg-gold rounded-full" />
            味わい特徴
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <DishTasteChart taste={dish.taste} />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-3 py-1.5 rounded-full bg-gold/8 border border-gold-pale/20 text-sumi-muted">
                  {dish.texture}
                </span>
                <span className="text-xs px-3 py-1.5 rounded-full bg-gold/8 border border-gold-pale/20 text-sumi-muted">
                  {dish.servingTemperature}
                </span>
                <span className="text-xs px-3 py-1.5 rounded-full bg-gold/8 border border-gold-pale/20 text-sumi-muted">
                  {dish.cookingMethod}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Pairing Principles */}
        {allPrinciples.size > 0 && (
          <section className="glass-card p-6 md:p-8 mb-8">
            <h2 className="font-serif text-lg text-sumi mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-gold rounded-full" />
              ペアリングのポイント
            </h2>
            <div className="space-y-4">
              {Array.from(allPrinciples.values()).map((principle) => (
                <div
                  key={principle.principleId}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white/40 border border-gold-pale/15"
                >
                  <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold shrink-0 mt-0.5">
                    <PrincipleIcon id={principle.principleId} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gold mb-1">{principle.principleName}</h3>
                    <p className="text-xs text-sumi-muted leading-relaxed">{principle.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Ideal Sake Description */}
        <section className="glass-card p-6 md:p-8 mb-8">
          <h2 className="font-serif text-lg text-sumi mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-gold rounded-full" />
            おすすめパラメータ
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <RadarChart sakeParams={idealParams} dark />
            </div>
            <div className="flex items-center">
              <p className="text-sumi-muted text-sm leading-relaxed">
                {idealDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Sake Results */}
        <section className="mb-12">
          <h2 className="font-serif text-xl text-sumi mb-6 flex items-center gap-2">
            <span className="w-1 h-5 bg-gold rounded-full" />
            おすすめの日本酒
            <span className="text-sm text-sumi-muted/60 font-sans ml-2">{results.length}銘柄</span>
          </h2>
          <div className="space-y-4">
            {results.map((result, index) => (
              <DishSakeCard
                key={result.sake.id}
                result={result}
                idealParams={idealParams}
                rank={index + 1}
                expanded={expandedSake === result.sake.id}
                onToggle={() =>
                  setExpandedSake(expandedSake === result.sake.id ? null : result.sake.id)
                }
              />
            ))}
          </div>
        </section>

        {/* Chat CTA */}
        <section className="text-center py-8 border-t border-gold-pale/15">
          <p className="text-sumi-muted/50 text-sm mb-4">もっと詳しく知りたいですか？</p>
          <Link
            href={`/chat?context=${encodeURIComponent(`${dish.name}に合う日本酒について教えてください`)}`}
            className="inline-flex items-center gap-2 glass-card-hover px-6 py-3 text-sm text-sumi-muted hover:text-gold transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            AIソムリエに相談する
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}

// Individual sake card with bottle illustration
function DishSakeCard({
  result,
  idealParams,
  rank,
  expanded,
  onToggle,
}: {
  result: DishApiResult;
  idealParams: SakeParams;
  rank: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { sake, score, matches, individualExplanation } = result;

  return (
    <div
      className={`rounded-2xl transition-all duration-300 overflow-hidden ${
        expanded
          ? "glass-card border-gold/25"
          : "glass-card-subtle hover:border-gold-pale/25"
      }`}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full text-left p-5 md:p-6"
      >
        <div className="flex items-start gap-4">
          {/* Bottle illustration */}
          <div className="shrink-0 hidden sm:block">
            <SakeBottle
              name={sake.name}
              bottleColor={sake.bottleColor}
              labelStyle={sake.labelStyle}
              size="sm"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-gold/50 font-serif text-xs">#{rank}</span>
                  <h3 className="font-serif text-lg text-sumi truncate">{sake.name}</h3>
                </div>
                <div className="flex items-center gap-3 text-xs text-sumi-muted/60">
                  <span className="flex items-center gap-1">
                    <Wine className="w-3 h-3" />
                    {sakeTypeLabels[sake.type]}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {sake.region}
                  </span>
                  {sake.rice_polishing_rate && (
                    <span>精米{sake.rice_polishing_rate}%</span>
                  )}
                  <span>{priceRangeLabels[sake.price_range]}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="text-2xl font-bold text-gold">{score}<span className="text-sm text-gold/50">%</span></div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 text-sumi-muted/30 transition-transform duration-300 ${expanded ? "rotate-90" : ""}`}
                />
              </div>
            </div>

            {matches.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {matches.map((m) => (
                  <span
                    key={m.principleId}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/15"
                  >
                    {m.principleName}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-5 md:px-6 pb-6 pt-0 border-t border-gold-pale/15">
          <div className="grid md:grid-cols-5 gap-6 mt-5">
            {/* Bottle + Chart */}
            <div className="md:col-span-2 flex flex-col items-center gap-4">
              <div className="hidden md:block">
                <SakeBottle
                  name={sake.name}
                  bottleColor={sake.bottleColor}
                  labelStyle={sake.labelStyle}
                  size="lg"
                />
              </div>
              <RadarChart
                sakeParams={sake.params}
                idealParams={idealParams}
                sakeName={sake.name}
                dark
              />
            </div>

            {/* Details */}
            <div className="md:col-span-3 flex flex-col justify-center">
              <p className="text-sumi-light text-sm leading-relaxed mb-4">
                {individualExplanation}
              </p>
              <p className="text-sumi-muted/60 text-xs leading-relaxed mb-5">
                {sake.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-sumi-muted/60 mb-4">
                <span>アルコール {sake.alcohol}%</span>
                {sake.rice_polishing_rate && <span>精米歩合 {sake.rice_polishing_rate}%</span>}
                <span>{sake.brewery}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {sake.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-sumi/5 border border-sumi/8 text-sumi-muted/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={`/sake/${sake.id}`}
                className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-gold-light transition-colors"
              >
                詳細を見る
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===========================
// Category-based Pairing View (legacy)
// ===========================

function CategoryPairingView({ data }: { data: CategoryApiResponse }) {
  const { category, results } = data;
  const [selectedSake, setSelectedSake] = useState<Sake | null>(null);

  const displaySake = selectedSake || results[0]?.sake;
  const selectedResult = results.find((r) => r.sake.id === displaySake?.id);

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sumi-muted hover:text-gold transition-colors text-sm mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          トップに戻る
        </Link>

        <div className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-sumi mb-2">
            <span className="text-3xl mr-2">{category.icon}</span>
            {category.name}
            <span className="text-gold ml-2">に合う日本酒</span>
          </h1>
          <p className="text-sumi-muted text-sm">{category.description}とのペアリング結果</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Radar Chart */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6 sticky top-4">
              <h2 className="font-serif text-lg text-sumi mb-3">味わいチャート</h2>
              {displaySake && (
                <RadarChart
                  sakeParams={displaySake.params}
                  idealParams={category.ideal_params}
                  sakeName={displaySake.name}
                  dark
                />
              )}
              {selectedResult && selectedResult.reasons.length > 0 && (
                <div className="mt-4 space-y-1.5">
                  {selectedResult.reasons.map((reason, i) => (
                    <p key={i} className="text-sm text-sumi-muted flex items-start gap-1.5">
                      <span className="text-gold shrink-0">●</span>
                      {reason}
                    </p>
                  ))}
                </div>
              )}
              <div className="mt-5 pt-4 border-t border-gold-pale/15 flex justify-center">
                <Link
                  href={`/chat?context=${encodeURIComponent(`${category.name}に合う日本酒を探しています`)}`}
                  className="text-sm text-sumi-muted hover:text-gold transition inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  AIソムリエに相談する
                </Link>
              </div>
            </div>
          </div>

          {/* Results List */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-sm text-sumi-muted/60 mb-2">{results.length}件の結果</p>
            {results.map(({ sake, score }) => (
              <button
                key={sake.id}
                onClick={() => setSelectedSake(sake)}
                className={`w-full text-left rounded-2xl transition-all duration-300 p-5 flex gap-4 ${
                  displaySake?.id === sake.id
                    ? "glass-card border-gold/25"
                    : "glass-card-subtle hover:border-gold-pale/25"
                }`}
              >
                {/* Bottle */}
                <div className="shrink-0 hidden sm:block">
                  <SakeBottle
                    name={sake.name}
                    bottleColor={sake.bottleColor}
                    labelStyle={sake.labelStyle}
                    size="sm"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-base text-sumi truncate">{sake.name}</h3>
                      <p className="text-xs text-sumi-muted/50 mt-0.5">{sake.name_en}</p>
                    </div>
                    <div className="ml-3 bg-gold/10 text-gold rounded-full px-3 py-1 text-sm font-bold shrink-0">
                      {Math.round(score)}%
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-sumi-muted/60 mb-2">
                    <span className="flex items-center gap-1">
                      <Wine className="w-3 h-3" />
                      {sakeTypeLabels[sake.type]}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {sake.region}
                    </span>
                  </div>
                  <p className="text-xs text-sumi-muted/60 line-clamp-2">{sake.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {sake.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-sumi/5 text-sumi-muted/50"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="text-[10px] text-gold/60 ml-auto">
                      {priceRangeLabels[sake.price_range]}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PairingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-10 h-10 animate-spin text-gold mx-auto mb-4" />
            <p className="text-sumi-muted/60 text-sm">読み込み中...</p>
          </div>
        </div>
      }
    >
      <PairingContent />
    </Suspense>
  );
}
