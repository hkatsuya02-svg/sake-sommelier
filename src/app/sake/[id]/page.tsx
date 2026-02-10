"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getSakeById } from "@/lib/sake";
import { Sake } from "@/types/sake";
import { RadarChart } from "@/components/RadarChart";
import { SakeBottle } from "@/components/SakeBottle";
import { sakeTypeLabels, priceRangeLabels } from "@/types/sake";
import { ArrowLeft, MapPin, Wine, Percent, Wheat } from "lucide-react";
import Link from "next/link";

export default function SakeDetailPage() {
  const params = useParams();
  const [sake, setSake] = useState<Sake | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      getSakeById(params.id as string).then((data) => {
        setSake(data);
        setLoading(false);
      });
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-sumi-muted">読み込み中...</p>
      </div>
    );
  }

  if (!sake) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-sumi-muted mb-4">日本酒が見つかりませんでした。</p>
        <Link href="/sake" className="text-gold hover:text-gold-light transition inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          一覧に戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/sake" className="text-gold hover:text-gold-light transition inline-flex items-center gap-1 mb-6">
        <ArrowLeft className="w-4 h-4" />
        一覧に戻る
      </Link>

      <div className="glass-card rounded-2xl overflow-hidden">
        {/* Header with bottle */}
        <div className="bg-white/30 p-6 md:p-8">
          <div className="flex gap-6">
            {/* Bottle */}
            <div className="shrink-0 hidden sm:block">
              <SakeBottle
                name={sake.name}
                bottleColor={sake.bottleColor}
                labelStyle={sake.labelStyle}
                size="lg"
              />
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="font-serif text-2xl md:text-3xl font-bold text-sumi mb-1">
                    {sake.name}
                  </h1>
                  <p className="text-sumi-muted/60 text-sm">{sake.name_en}</p>
                </div>
                <span className="bg-gold/10 text-gold px-3 py-1 rounded-full text-sm border border-gold/15">
                  {priceRangeLabels[sake.price_range]}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-sumi-muted">
                <span className="flex items-center gap-1">
                  <Wine className="w-4 h-4" />
                  {sakeTypeLabels[sake.type]}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {sake.region}
                </span>
                <span>{sake.brewery}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {/* Description */}
          <p className="text-sumi-light leading-relaxed mb-8">{sake.description}</p>

          {/* Specs */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/40 rounded-xl p-4 text-center border border-gold-pale/10">
              <Percent className="w-5 h-5 text-gold mx-auto mb-1" />
              <p className="text-xs text-sumi-muted">アルコール度数</p>
              <p className="font-serif text-lg text-sumi">{sake.alcohol}%</p>
            </div>
            {sake.rice_polishing_rate && (
              <div className="bg-white/40 rounded-xl p-4 text-center border border-gold-pale/10">
                <Wheat className="w-5 h-5 text-gold mx-auto mb-1" />
                <p className="text-xs text-sumi-muted">精米歩合</p>
                <p className="font-serif text-lg text-sumi">{sake.rice_polishing_rate}%</p>
              </div>
            )}
            <div className="bg-white/40 rounded-xl p-4 text-center border border-gold-pale/10">
              <Wine className="w-5 h-5 text-gold mx-auto mb-1" />
              <p className="text-xs text-sumi-muted">種類</p>
              <p className="font-serif text-lg text-sumi">{sakeTypeLabels[sake.type]}</p>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="mb-8">
            <h2 className="font-serif text-lg text-sumi mb-4">味わいチャート</h2>
            <RadarChart sakeParams={sake.params} sakeName={sake.name} dark />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {sake.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm bg-sumi/5 border border-sumi/8 px-4 py-1.5 rounded-full text-sumi-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
