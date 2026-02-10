interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          role === "user"
            ? "bg-sumi text-white rounded-br-sm"
            : "glass-card text-sumi-light rounded-bl-sm"
        }`}
      >
        {role === "assistant" && (
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-sm">🍶</span>
            <span className="text-xs font-medium text-gold">ソムリエ</span>
          </div>
        )}
        <p className="text-sm whitespace-pre-wrap leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
