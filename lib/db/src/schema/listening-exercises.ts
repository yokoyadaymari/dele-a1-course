import { pgTable, text, serial, timestamp, boolean, integer, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const listeningExercisesTable = pgTable("listening_exercises", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  scriptText: text("script_text").notNull(),
  exerciseType: text("exercise_type").notNull().default("conversation"),
  level: text("level").notNull().default("A1"),
  questions: json("questions")
    .$type<Array<{ question: string; options: string[]; correctAnswer: string; explanation?: string }>>()
    .notNull()
    .default([]),
  isPublished: boolean("is_published").notNull().default(false),
  order: integer("order").notNull().default(0),
  difficulty: integer("difficulty").notNull().default(2),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertListeningExerciseSchema = createInsertSchema(listeningExercisesTable).omit({ id: true, createdAt: true });
export type InsertListeningExercise = z.infer<typeof insertListeningExerciseSchema>;
export type ListeningExercise = typeof listeningExercisesTable.$inferSelect;
