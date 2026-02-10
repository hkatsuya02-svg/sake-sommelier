"use client";

import Link from "next/link";
import { Wine, MessageCircle, Search, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white/50 backdrop-blur-md text-sumi border-b border-gold-pale/20 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <Wine className="w-6 h-6 text-gold" />
          <span className="font-serif text-xl font-bold tracking-wide text-sumi">酒ソムリエ</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sumi-muted hover:text-gold transition text-sm">
            ホーム
          </Link>
          <Link href="/sake" className="text-sumi-muted hover:text-gold transition text-sm flex items-center gap-1">
            <Search className="w-4 h-4" />
            日本酒を探す
          </Link>
          <Link href="/chat" className="text-sumi-muted hover:text-gold transition text-sm flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            AIソムリエ
          </Link>
        </nav>

        <button
          className="md:hidden p-1 text-sumi-muted"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-white/60 backdrop-blur-md border-t border-gold-pale/15 px-4 pb-4 pt-2 flex flex-col gap-3">
          <Link href="/" className="text-sumi-muted hover:text-gold transition text-sm py-1" onClick={() => setMenuOpen(false)}>
            ホーム
          </Link>
          <Link href="/sake" className="text-sumi-muted hover:text-gold transition text-sm py-1 flex items-center gap-1" onClick={() => setMenuOpen(false)}>
            <Search className="w-4 h-4" />
            日本酒を探す
          </Link>
          <Link href="/chat" className="text-sumi-muted hover:text-gold transition text-sm py-1 flex items-center gap-1" onClick={() => setMenuOpen(false)}>
            <MessageCircle className="w-4 h-4" />
            AIソムリエ
          </Link>
        </nav>
      )}
    </header>
  );
}
