"use client";

import { SakeType, PriceRange, sakeTypeLabels, priceRangeLabels } from "@/types/sake";
import { Filter } from "lucide-react";

interface FilterPanelProps {
  selectedTypes: SakeType[];
  selectedPriceRanges: PriceRange[];
  onTypeToggle: (type: SakeType) => void;
  onPriceRangeToggle: (range: PriceRange) => void;
  onClear: () => void;
}

export function FilterPanel({
  selectedTypes,
  selectedPriceRanges,
  onTypeToggle,
  onPriceRangeToggle,
  onClear,
}: FilterPanelProps) {
  const hasFilters = selectedTypes.length > 0 || selectedPriceRanges.length > 0;

  return (
    <div className="glass-card rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif text-lg text-sumi flex items-center gap-2">
          <Filter className="w-5 h-5 text-gold" />
          絞り込み
        </h3>
        {hasFilters && (
          <button
            onClick={onClear}
            className="text-sm text-gold hover:text-gold-light transition"
          >
            クリア
          </button>
        )}
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-sumi-muted mb-2">種類</h4>
        <div className="flex flex-wrap gap-2">
          {(Object.entries(sakeTypeLabels) as [SakeType, string][]).slice(0, 8).map(
            ([type, label]) => (
              <button
                key={type}
                onClick={() => onTypeToggle(type)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  selectedTypes.includes(type)
                    ? "bg-sumi text-white border-sumi"
                    : "bg-white/50 text-sumi-muted border-gold-pale/20 hover:border-gold/40"
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-sumi-muted mb-2">価格帯</h4>
        <div className="flex flex-wrap gap-2">
          {(Object.entries(priceRangeLabels) as [PriceRange, string][]).map(
            ([range, label]) => (
              <button
                key={range}
                onClick={() => onPriceRangeToggle(range)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  selectedPriceRanges.includes(range)
                    ? "bg-gold text-white border-gold"
                    : "bg-white/50 text-sumi-muted border-gold-pale/20 hover:border-gold/40"
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
