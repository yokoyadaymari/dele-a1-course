import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const readingPassagesTable = pgTable("reading_passages", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  passageType: text("passage_type").notNull().default("article"),
  body: text("body").notNull(),
  wordCount: integer("word_count").notNull().default(0),
  level: text("level").notNull().default("A2"),
  order: integer("order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const readingQuestionsTable = pgTable("reading_questions", {
  id: serial("id").primaryKey(),
  passageId: integer("passage_id").notNull().references(() => readingPassagesTable.id, { onDelete: "cascade" }),
  question: text("question").notNull(),
  options: text("options").array().notNull(),
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation"),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertReadingPassageSchema = createInsertSchema(readingPassagesTable).omit({ id: true, createdAt: true });
export type InsertReadingPassage = z.infer<typeof insertReadingPassageSchema>;
export type ReadingPassage = typeof readingPassagesTable.$inferSelect;

export const insertReadingQuestionSchema = createInsertSchema(readingQuestionsTable).omit({ id: true, createdAt: true });
export type InsertReadingQuestion = z.infer<typeof insertReadingQuestionSchema>;
export type ReadingQuestion = typeof readingQuestionsTable.$inferSelect;
