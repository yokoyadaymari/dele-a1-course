import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const speakingTasksTable = pgTable("speaking_tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  taskType: text("task_type").notNull().default("monologue"),
  description: text("description").notNull(),
  promptText: text("prompt_text").notNull(),
  imageDescription: text("image_description"),
  timeLimit: integer("time_limit").notNull().default(120),
  level: text("level").notNull().default("A2"),
  modelAnswer: text("model_answer"),
  tips: text("tips").array().notNull().default([]),
  isPublished: boolean("is_published").notNull().default(false),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertSpeakingTaskSchema = createInsertSchema(speakingTasksTable).omit({ id: true, createdAt: true });
export type InsertSpeakingTask = z.infer<typeof insertSpeakingTaskSchema>;
export type SpeakingTask = typeof speakingTasksTable.$inferSelect;
