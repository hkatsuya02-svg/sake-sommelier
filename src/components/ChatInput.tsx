import { Send } from "lucide-react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

export function ChatInput({ value, onChange, onSend, disabled }: ChatInputProps) {
  return (
    <div className="border-t border-gold-pale/15 pt-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && onSend()}
          placeholder="日本酒について聞いてみましょう..."
          className="flex-1 px-4 py-3 rounded-xl border border-gold-pale/20 bg-white/60 text-sumi-light text-sm placeholder-sumi-muted/40 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-transparent"
          disabled={disabled}
        />
        <button
          onClick={onSend}
          disabled={!value.trim() || disabled}
          className="bg-sumi hover:bg-sumi-light text-white px-4 py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
