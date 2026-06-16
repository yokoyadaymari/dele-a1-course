import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const writingPromptsTable = pgTable("writing_prompts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  promptText: text("prompt_text").notNull(),
  level: text("level").notNull().default("A1"),
  topic: text("topic"),
  wordCountMin: integer("word_count_min"),
  wordCountMax: integer("word_count_max"),
  modelAnswer: text("model_answer"),
  isPublished: boolean("is_published").notNull().default(false),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertWritingPromptSchema = createInsertSchema(writingPromptsTable).omit({ id: true, createdAt: true });
export type InsertWritingPrompt = z.infer<typeof insertWritingPromptSchema>;
export type WritingPrompt = typeof writingPromptsTable.$inferSelect;
