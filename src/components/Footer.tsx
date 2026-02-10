import { Wine } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white/30 backdrop-blur-sm text-sumi-muted py-8 mt-12 border-t border-gold-pale/15">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Wine className="w-5 h-5 text-gold/60" />
            <span className="font-serif text-lg text-sumi-muted">酒ソムリエ</span>
          </div>
          <p className="text-sm text-center text-sumi-muted/70">
            お酒は20歳になってから。飲酒運転は法律で禁止されています。
          </p>
          <p className="text-xs text-sumi-muted/50">
            &copy; {new Date().getFullYear()} Sake Sommelier
          </p>
        </div>
      </div>
    </footer>
  );
}
