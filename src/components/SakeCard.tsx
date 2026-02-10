import Link from "next/link";
import { Sake, sakeTypeLabels, priceRangeLabels } from "@/types/sake";
import { SakeBottle } from "@/components/SakeBottle";
import { MapPin, Wine } from "lucide-react";

interface SakeCardProps {
  sake: Sake;
  score?: number;
}

export function SakeCard({ sake, score }: SakeCardProps) {
  return (
    <Link href={`/sake/${sake.id}`}>
      <div className="glass-card-hover rounded-xl p-5 group">
        <div className="flex gap-4">
          {/* Bottle illustration */}
          <div className="shrink-0 flex items-start pt-1">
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
                <h3 className="font-serif text-lg font-bold text-sumi group-hover:text-gold transition truncate">
                  {sake.name}
                </h3>
                <p className="text-xs text-sumi-muted/60 mt-0.5">{sake.name_en}</p>
              </div>
              {score !== undefined && (
                <div className="ml-3 bg-gold/10 text-gold rounded-full px-3 py-1 text-sm font-bold shrink-0">
                  {Math.round(score)}%
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 text-sm text-sumi-muted mb-2">
              <span className="flex items-center gap-1">
                <Wine className="w-3.5 h-3.5" />
                {sakeTypeLabels[sake.type]}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {sake.region}
              </span>
            </div>

            <p className="text-sm text-sumi-light/80 line-clamp-2 mb-3">
              {sake.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {sake.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-sumi/5 border border-sumi/8 px-2 py-0.5 rounded-full text-sumi-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-xs text-gold font-medium">
                {priceRangeLabels[sake.price_range]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
