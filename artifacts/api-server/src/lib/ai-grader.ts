import { openai } from "@workspace/integrations-openai-ai-server";

export interface GradeResult {
  score: number;
  feedback: string;
}

interface PromptContext {
  promptText: string;
  topic?: string | null;
  wordCountMin?: number | null;
  wordCountMax?: number | null;
  modelAnswer?: string | null;
  level?: string;
}

export async function gradeWritingWithAI(
  content: string,
  context: PromptContext
): Promise<GradeResult> {
  const wordCount = content.trim().split(/\s+/).filter((w) => w.length > 0).length;

  const levelLabel = context.level === "A2" ? "DELE A2レベル（初中級）" : "DELE A1レベル（初級）";

  const systemPrompt = `あなたはスペイン語教師です。日本の大学一年生が書いた${levelLabel}のスペイン語作文を採点してください。

採点基準（合計10点）：
- 文法の正確さ（4点）：動詞活用・冠詞・語順・性数一致
- 語彙・表現（3点）：適切な単語選択、多様な表現
- 内容・一貫性（3点）：課題への応答の適切さ、文章の流れ

フィードバックは日本語で書いてください。具体的な誤りを指摘し、励ます形で締めくくること。

レスポンスは必ず以下のJSON形式のみで返してください：
{"score": <0-10の整数>, "feedback": "<日本語のフィードバック（200字以内）>"}`;

  const wordCountNote =
    context.wordCountMin || context.wordCountMax
      ? `（目安語数：${context.wordCountMin && context.wordCountMax ? `${context.wordCountMin}〜${context.wordCountMax}語` : context.wordCountMin ? `${context.wordCountMin}語以上` : `${context.wordCountMax}語以内`}、実際の語数：${wordCount}語）`
      : `（語数：${wordCount}語）`;

  const modelAnswerNote = context.modelAnswer
    ? `\n\n模範解答（参考）：\n${context.modelAnswer}`
    : "";

  const userPrompt = `課題テーマ：${context.topic ?? "自由テーマ"}
課題文：${context.promptText}${wordCountNote}${modelAnswerNote}

学生の作文：
${content}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
    response_format: { type: "json_object" },
  });

  const raw = response.choices[0]?.message?.content ?? "{}";

  let parsed: { score?: unknown; feedback?: unknown };
  try {
    parsed = JSON.parse(raw);
  } catch {
    parsed = {};
  }

  const score = typeof parsed.score === "number"
    ? Math.min(10, Math.max(0, Math.round(parsed.score)))
    : 5;

  const feedback = typeof parsed.feedback === "string" && parsed.feedback.length > 0
    ? parsed.feedback
    : "AIによる採点が完了しました。";

  return { score, feedback };
}
