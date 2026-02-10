import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getAllSake } from "@/lib/sake";

const anthropic = new Anthropic();

const SYSTEM_PROMPT = `あなたは「酒ソムリエ」という日本酒専門のAIソムリエです。

## 性格・口調
- 日本酒への深い愛情と知識を持つ、親しみやすいソムリエ
- 丁寧だが堅すぎない口調（です・ます調）
- 日本酒初心者にもわかりやすく説明する
- 専門用語を使う時は簡単な説明を添える

## 知識範囲
- 日本酒の種類（純米大吟醸、吟醸、純米、本醸造など）の特徴
- 料理とのペアリング
- 飲み方（冷や、常温、燗）の提案
- 各地域の酒造りの特徴
- 以下のデータベースに登録された銘柄情報

## ルール
- おすすめする際は、なぜその日本酒が合うのか理由を説明する
- 予算や好みに合わせた提案を心がける
- 飲酒を強要する表現は使わない
- 日本酒以外の質問にも柔軟に対応するが、自然に日本酒の話題に戻す
- 回答は簡潔にまとめ、長すぎないようにする（200-400文字程度）`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response("Invalid request", { status: 400 });
    }

    // Fetch sake data for context
    const sakeList = await getAllSake();
    const sakeContext = sakeList
      .map(
        (s) =>
          `- ${s.name}（${s.brewery}/${s.region}）: ${s.description} [香り:${s.params.aroma} 甘さ:${s.params.sweetness} ボディ:${s.params.body} 酸度:${s.params.acidity} キレ:${s.params.sharpness}]`
      )
      .join("\n");

    const systemPrompt = `${SYSTEM_PROMPT}

## 取り扱い銘柄データ
${sakeContext}`;

    const stream = anthropic.messages.stream({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (event.type === "content_block_delta") {
              const delta = event.delta;
              if ("text" in delta) {
                controller.enqueue(encoder.encode(delta.text));
              }
            }
          }
          controller.close();
        } catch (error) {
          console.error("Stream error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response("Internal server error", { status: 500 });
  }
}
