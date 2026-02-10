"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAllCategoriesLarge, getMediumCategoriesByLarge, getDishesByMedium } from "@/lib/dish";
import { CategoryLarge, CategoryMedium, DishProfile } from "@/types/dish";
import { Search, Sparkles, Wine, ArrowRight, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Simple taste dots display
function TasteDots({ label, value }: { label: string; value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] text-sumi-muted/60">
      <span className="text-sumi-muted/40">{label}</span>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${i <= value ? "bg-gold/70" : "bg-sumi/10"}`}
        />
      ))}
    </span>
  );
}

// Dish image with fallback
function DishImage({ dish, className = "" }: { dish: DishProfile; className?: string }) {
  const [error, setError] = useState(false);

  if (!dish.imageUrl || error) {
    const placeholderClass =
      dish.categoryLarge === "seafood" ? "img-placeholder-seafood" :
      dish.categoryLarge === "meat" ? "img-placeholder-meat" :
      dish.categoryLarge === "fried" ? "img-placeholder-fried" :
      dish.categoryLarge === "washoku" ? "img-placeholder-veg" :
      "img-placeholder-default";

    return (
      <div className={`${placeholderClass} flex items-center justify-center ${className}`}>
        <span className="text-3xl opacity-50">
          {dish.categoryLarge === "seafood" ? "🐟" :
           dish.categoryLarge === "meat" ? "🥩" :
           dish.categoryLarge === "fried" ? "🍤" :
           dish.categoryLarge === "nabe" ? "🍲" :
           dish.categoryLarge === "chinese" ? "🥟" :
           dish.categoryLarge === "korean" ? "🌶️" :
           dish.categoryLarge === "dessert" ? "🍡" :
           dish.categoryLarge === "western" ? "🧀" :
           "🍶"}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={dish.imageUrl}
      alt={dish.name}
      fill
      className={`object-cover ${className}`}
      loading="lazy"
      onError={() => setError(true)}
      sizes="(max-width: 640px) 50vw, 300px"
    />
  );
}

export default function HomePage() {
  const router = useRouter();
  const [foodText, setFoodText] = useState("");

  // 3-level selection state
  const [selectedLarge, setSelectedLarge] = useState<CategoryLarge | null>(null);
  const [selectedMedium, setSelectedMedium] = useState<CategoryMedium | null>(null);

  // Async data
  const [allCategoriesLarge, setAllCategoriesLarge] = useState<CategoryLarge[]>([]);
  const [mediumCategories, setMediumCategories] = useState<CategoryMedium[]>([]);
  const [dishList, setDishList] = useState<DishProfile[]>([]);

  useEffect(() => {
    getAllCategoriesLarge().then(setAllCategoriesLarge);
  }, []);

  useEffect(() => {
    if (selectedLarge) {
      getMediumCategoriesByLarge(selectedLarge.id).then(setMediumCategories);
    } else {
      setMediumCategories([]);
    }
  }, [selectedLarge]);

  useEffect(() => {
    if (selectedMedium) {
      getDishesByMedium(selectedMedium.id).then(setDishList);
    } else {
      setDishList([]);
    }
  }, [selectedMedium]);

  const handleSearch = () => {
    if (foodText.trim()) {
      router.push(`/pairing?q=${encodeURIComponent(foodText.trim())}`);
    }
  };

  const handleDishSelect = (dish: DishProfile) => {
    router.push(`/pairing?dish=${dish.id}`);
  };

  const goBack = () => {
    if (selectedMedium) {
      setSelectedMedium(null);
    } else if (selectedLarge) {
      setSelectedLarge(null);
    }
  };

  // Current breadcrumb
  const breadcrumb = [
    selectedLarge && { label: selectedLarge.name, onClick: () => { setSelectedLarge(null); setSelectedMedium(null); } },
    selectedMedium && { label: selectedMedium.name, onClick: () => setSelectedMedium(null) },
  ].filter(Boolean) as { label: string; onClick: () => void }[];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-36">
        {/* Warm overlay on wood */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-transparent" />
        <div className="hero-ripple w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="hero-ripple w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: "2s" }} />
        <div className="hero-ripple-slow w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: "4s" }} />
        <div className="hero-ripple w-[200px] h-[200px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: "6s" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,105,20,0.04)_0%,transparent_70%)]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-gold-pale/25 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs text-gold tracking-widest font-sans">AI SAKE SOMMELIER</span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 tracking-wide leading-tight">
            <span className="text-sumi">今宵の一杯を、</span>
            <br />
            <span className="text-gold">見つけよう</span>
          </h1>

          <p className="text-sumi-muted text-base md:text-lg mb-14 max-w-md mx-auto leading-relaxed font-sans">
            あなたの料理に寄り添う、
            <br className="md:hidden" />
            最高の日本酒をAIが提案します
          </p>

          {/* Search Input */}
          <div className="max-w-xl mx-auto">
            <div className="flex gap-3">
              <div className="flex-1 relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-sumi-muted/30 group-focus-within:text-gold transition-colors duration-300" />
                <input
                  type="text"
                  placeholder="今日の料理は？（例: マグロの刺身、すき焼き）"
                  value={foodText}
                  onChange={(e) => setFoodText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="search-shimmer w-full pl-14 pr-5 py-4 rounded-2xl bg-white/60 border border-gold-pale/20 text-sumi-light text-sm focus:outline-none focus:border-gold/40 focus:bg-white/80 backdrop-blur-sm transition-all duration-300 placeholder:text-sumi-muted/30"
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={!foodText.trim()}
                className="bg-sumi hover:bg-sumi-light text-white px-7 py-4 rounded-2xl font-medium transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-sumi/10 hover:shadow-sumi/20"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">提案</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Level Category Selection */}
      <section className="max-w-5xl mx-auto px-4 -mt-10 relative z-10">
        <div className="glass-card p-6 md:p-10 shadow-xl shadow-sumi/5">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            {breadcrumb.length > 0 && (
              <button onClick={goBack} className="text-sumi-muted/50 hover:text-gold transition p-1">
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center gap-1.5 text-sm">
              <button
                onClick={() => { setSelectedLarge(null); setSelectedMedium(null); }}
                className={`transition ${breadcrumb.length === 0 ? "text-gold font-medium" : "text-sumi-muted/50 hover:text-sumi-muted"}`}
              >
                料理を選ぶ
              </button>
              {breadcrumb.map((item, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-sumi-muted/30" />
                  <button
                    onClick={item.onClick}
                    className={`transition ${i === breadcrumb.length - 1 ? "text-gold font-medium" : "text-sumi-muted/50 hover:text-sumi-muted"}`}
                  >
                    {item.label}
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Level 1: Large Categories */}
          {!selectedLarge && (
            <>
              <div className="text-center mb-8">
                <h2 className="font-serif text-xl md:text-2xl text-sumi mb-2">
                  料理のジャンルを選ぶ
                </h2>
                <p className="text-sm text-sumi-muted font-sans">まずは大まかなジャンルから</p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 md:gap-4">
                {allCategoriesLarge.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedLarge(cat)}
                    className="category-card-hover group relative flex flex-col items-center gap-2.5 p-4 md:p-5 rounded-2xl border border-gold-pale/15 bg-white/40 hover:border-gold/30 hover:bg-white/70 transition-all duration-300 overflow-hidden"
                  >
                    {/* Background image at low opacity */}
                    {cat.imageUrl && (
                      <Image
                        src={cat.imageUrl}
                        alt=""
                        fill
                        className="object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                        sizes="150px"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-white/30 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10 w-11 h-11 rounded-xl flex items-center justify-center font-serif text-lg font-bold bg-gold/8 text-gold group-hover:bg-gold/15 transition-all duration-300">
                      {cat.icon}
                    </div>
                    <span className="relative z-10 font-serif text-xs md:text-sm font-medium text-sumi group-hover:text-sumi transition-colors duration-300 leading-tight text-center">
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Level 2: Medium Categories */}
          {selectedLarge && !selectedMedium && (
            <>
              <div className="text-center mb-8">
                <h2 className="font-serif text-xl md:text-2xl text-sumi mb-2">
                  {selectedLarge.icon} {selectedLarge.name}
                </h2>
                <p className="text-sm text-sumi-muted font-sans">料理の種類を選んでください</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
                {mediumCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedMedium(cat)}
                    className="group flex items-center gap-3 p-4 rounded-2xl border border-gold-pale/10 bg-white/30 hover:border-gold/25 hover:bg-white/60 transition-all duration-300"
                  >
                    <ChevronRight className="w-4 h-4 text-sumi-muted/30 group-hover:text-gold transition-colors" />
                    <span className="font-serif text-sm text-sumi-light group-hover:text-sumi transition-colors">
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Level 3: Specific Dishes with Images */}
          {selectedMedium && (
            <>
              <div className="text-center mb-8">
                <h2 className="font-serif text-xl md:text-2xl text-sumi mb-2">
                  {selectedMedium.name}
                </h2>
                <p className="text-sm text-sumi-muted font-sans">具体的な料理を選んでください</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {dishList.map((dish) => (
                  <button
                    key={dish.id}
                    onClick={() => handleDishSelect(dish)}
                    className="group text-left rounded-2xl border border-gold-pale/10 bg-white/30 hover:border-gold/25 hover:bg-white/60 transition-all duration-300 overflow-hidden"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <DishImage dish={dish} />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-transparent" />
                      <div className="absolute bottom-2 right-2">
                        <ArrowRight className="w-4 h-4 text-sumi-muted/40 group-hover:text-gold transition-colors" />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <h3 className="font-serif text-sm text-sumi group-hover:text-gold transition-colors mb-2">
                        {dish.name}
                      </h3>
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        <TasteDots label="旨" value={dish.taste.umami} />
                        <TasteDots label="脂" value={dish.taste.fattiness} />
                        <TasteDots label="塩" value={dish.taste.saltiness} />
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-sumi/3 border border-sumi/6 text-sumi-muted">
                          {dish.texture}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-sumi/3 border border-sumi/6 text-sumi-muted">
                          {dish.servingTemperature}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-5xl mx-auto px-4 py-20 md:py-28">
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl md:text-3xl text-sumi mb-3">三つの体験</h2>
          <div className="w-12 h-px bg-gold/40 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          <div className="group glass-card-hover p-7 md:p-8 text-center">
            <div className="w-14 h-14 bg-gold/8 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/15 transition-colors duration-500">
              <Sparkles className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-lg text-sumi mb-3">AIペアリング</h3>
            <p className="text-sm text-sumi-muted leading-relaxed font-sans">
              料理の味覚特徴を分析し、原則に基づいた科学的なマッチング
            </p>
          </div>

          <div className="group glass-card-hover p-7 md:p-8 text-center">
            <div className="w-14 h-14 bg-gold/8 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/15 transition-colors duration-500">
              <Wine className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-lg text-sumi mb-3">豊富な銘柄</h3>
            <p className="text-sm text-sumi-muted leading-relaxed font-sans">
              全国各地の厳選された日本酒を詳細なパラメータ付きで紹介
            </p>
          </div>

          <Link
            href="/chat"
            className="group glass-card-hover p-7 md:p-8 text-center"
          >
            <div className="w-14 h-14 bg-gold/8 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/15 transition-colors duration-500">
              <MessageCircle className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-lg text-sumi mb-3">AIソムリエ</h3>
            <p className="text-sm text-sumi-muted leading-relaxed font-sans">
              チャットで気軽に相談。あなたの好みに合った一本を提案
            </p>
          </Link>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-gold-pale/15 py-16 md:py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="font-serif text-sumi-muted/50 text-sm tracking-widest mb-6">
            日本酒の世界へ、ようこそ
          </p>
          <Link
            href="/sake"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light text-sm transition-colors duration-300 border-b border-gold/30 hover:border-gold/60 pb-1"
          >
            すべての銘柄を見る
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
