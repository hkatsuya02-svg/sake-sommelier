"use client";

import { useState, useMemo, useEffect } from "react";
import { getAllSake } from "@/lib/sake";
import { Sake, SakeType, PriceRange } from "@/types/sake";
import { SakeCard } from "@/components/SakeCard";
import { FilterPanel } from "@/components/FilterPanel";
import { Wine, Search } from "lucide-react";

export default function SakeListPage() {
  const [sakeList, setSakeList] = useState<Sake[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<SakeType[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<PriceRange[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getAllSake().then(setSakeList);
  }, []);

  const filteredSake = useMemo(() => {
    return sakeList.filter((sake) => {
      if (selectedTypes.length > 0 && !selectedTypes.includes(sake.type)) return false;
      if (selectedPriceRanges.length > 0 && !selectedPriceRanges.includes(sake.price_range)) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          sake.name.toLowerCase().includes(q) ||
          sake.brewery.toLowerCase().includes(q) ||
          sake.region.includes(q) ||
          sake.tags.some((t) => t.includes(q))
        );
      }
      return true;
    });
  }, [sakeList, selectedTypes, selectedPriceRanges, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl md:text-3xl text-sumi mb-2 flex items-center gap-2">
          <Wine className="w-7 h-7 text-gold" />
          日本酒を探す
        </h1>
        <p className="text-sumi-muted">お好みの条件で日本酒を探せます</p>
      </div>

      {/* Search */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sumi-muted/40" />
        <input
          type="text"
          placeholder="銘柄名、酒蔵、地域で検索..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gold-pale/20 bg-white/60 text-sumi-light text-sm placeholder-sumi-muted/40 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-transparent"
        />
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filter */}
        <div className="lg:col-span-1">
          <FilterPanel
            selectedTypes={selectedTypes}
            selectedPriceRanges={selectedPriceRanges}
            onTypeToggle={(type) =>
              setSelectedTypes((prev) =>
                prev.includes(type)
                  ? prev.filter((t) => t !== type)
                  : [...prev, type]
              )
            }
            onPriceRangeToggle={(range) =>
              setSelectedPriceRanges((prev) =>
                prev.includes(range)
                  ? prev.filter((r) => r !== range)
                  : [...prev, range]
              )
            }
            onClear={() => {
              setSelectedTypes([]);
              setSelectedPriceRanges([]);
            }}
          />
        </div>

        {/* Grid */}
        <div className="lg:col-span-3">
          <p className="text-sm text-sumi-muted mb-4">{filteredSake.length}件の日本酒</p>
          {filteredSake.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {filteredSake.map((sake) => (
                <SakeCard key={sake.id} sake={sake} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-sumi-muted">
              <Wine className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>条件に合う日本酒が見つかりませんでした</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
