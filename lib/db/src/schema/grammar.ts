import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const grammarTopicsTable = pgTable("grammar_topics", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  explanation: text("explanation").notNull(),
  level: text("level").notNull().default("初級"),
  examples: text("examples").array().notNull().default([]),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertGrammarTopicSchema = createInsertSchema(grammarTopicsTable).omit({ id: true, createdAt: true });
export type InsertGrammarTopic = z.infer<typeof insertGrammarTopicSchema>;
export type GrammarTopic = typeof grammarTopicsTable.$inferSelect;
