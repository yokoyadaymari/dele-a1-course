import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { wordsTable } from "./words";
import { grammarTopicsTable } from "./grammar";

export const exercisesTable = pgTable("exercises", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  question: text("question").notNull(),
  options: text("options").array(),
  correctAnswer: text("correct_answer").notNull(),
  wordId: integer("word_id").references(() => wordsTable.id, { onDelete: "set null" }),
  grammarTopicId: integer("grammar_topic_id").references(() => grammarTopicsTable.id, { onDelete: "set null" }),
  explanation: text("explanation"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertExerciseSchema = createInsertSchema(exercisesTable).omit({ id: true, createdAt: true });
export type InsertExercise = z.infer<typeof insertExerciseSchema>;
export type Exercise = typeof exercisesTable.$inferSelect;
