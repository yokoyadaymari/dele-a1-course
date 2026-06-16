import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { grammarTopicsTable } from "./grammar";
import { writingPromptsTable } from "./writing-prompts";

export const assignmentsTable = pgTable("assignments", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  grammarTopicId: integer("grammar_topic_id").references(() => grammarTopicsTable.id, { onDelete: "set null" }),
  writingPromptId: integer("writing_prompt_id").references(() => writingPromptsTable.id, { onDelete: "set null" }),
  weekNumber: integer("week_number").notNull(),
  dueDate: text("due_date").notNull(),
  isPublished: boolean("is_published").notNull().default(false),
  courseLevel: text("course_level").notNull().default("A1"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertAssignmentSchema = createInsertSchema(assignmentsTable).omit({ id: true, createdAt: true });
export type InsertAssignment = z.infer<typeof insertAssignmentSchema>;
export type Assignment = typeof assignmentsTable.$inferSelect;
