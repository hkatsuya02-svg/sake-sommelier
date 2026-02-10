"use client";

import { FoodCategory } from "@/types/sake";

const categoryGradients: Record<string, string> = {
  sashimi: "from-blue-400/20 via-cyan-300/10 to-blue-500/20",
  grilled_fish: "from-amber-400/20 via-orange-300/10 to-red-400/20",
  nimono: "from-amber-600/20 via-yellow-500/10 to-amber-700/20",
  agemono: "from-yellow-400/20 via-amber-300/10 to-orange-400/20",
  meat: "from-red-500/20 via-rose-400/10 to-red-600/20",
  nabe: "from-orange-400/20 via-red-300/10 to-amber-500/20",
  cheese: "from-yellow-300/20 via-amber-200/10 to-yellow-400/20",
  wagashi: "from-pink-300/20 via-rose-200/10 to-purple-300/20",
  chinese: "from-red-400/20 via-orange-300/10 to-yellow-400/20",
  italian: "from-green-400/20 via-emerald-300/10 to-teal-400/20",
};

const categoryIcons: Record<string, string> = {
  sashimi: "魚",
  grilled_fish: "焼",
  nimono: "煮",
  agemono: "揚",
  meat: "肉",
  nabe: "鍋",
  cheese: "酪",
  wagashi: "菓",
  chinese: "華",
  italian: "伊",
};

interface CategoryButtonProps {
  category: FoodCategory;
  selected?: boolean;
  onClick?: () => void;
}

export function CategoryButton({ category, selected, onClick }: CategoryButtonProps) {
  const gradient = categoryGradients[category.id] || "from-gray-400/20 to-gray-500/20";
  const icon = categoryIcons[category.id] || "酒";

  return (
    <button
      onClick={onClick}
      className={`category-card-hover group relative flex flex-col items-center gap-2.5 p-4 md:p-5 rounded-2xl border transition-all duration-300 overflow-hidden ${
        selected
          ? "border-gold bg-gradient-to-br from-gold/15 to-gold/5 glow-selected"
          : "border-white/10 bg-indigo-light/50 hover:border-gold/30 hover:bg-indigo-light/70"
      }`}
    >
      {/* Gradient background orb */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Kanji icon */}
      <div
        className={`relative z-10 w-11 h-11 rounded-xl flex items-center justify-center font-serif text-lg font-bold transition-all duration-300 ${
          selected
            ? "bg-gold text-indigo-dark shadow-lg shadow-gold/20"
            : "bg-white/10 text-gold group-hover:bg-white/15 group-hover:text-gold-light"
        }`}
      >
        {icon}
      </div>

      {/* Label */}
      <span
        className={`relative z-10 font-serif text-xs md:text-sm font-medium transition-colors duration-300 leading-tight text-center ${
          selected ? "text-gold" : "text-white/80 group-hover:text-white"
        }`}
      >
        {category.name}
      </span>

      {/* Selected indicator dot */}
      {selected && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
      )}
    </button>
  );
}
