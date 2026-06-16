import { pgTable, text, serial, timestamp, integer, unique } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { studentsTable } from "./students";
import { writingPromptsTable } from "./writing-prompts";

export const writingSubmissionsTable = pgTable("writing_submissions", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => studentsTable.id, { onDelete: "cascade" }),
  promptId: integer("prompt_id").notNull().references(() => writingPromptsTable.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  wordCount: integer("word_count").notNull().default(0),
  aiScore: integer("ai_score"),
  aiFeedback: text("ai_feedback"),
  score: integer("score"),
  feedback: text("feedback"),
  teacherReviewed: integer("teacher_reviewed").notNull().default(0),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [unique().on(t.studentId, t.promptId)]);

export const insertWritingSubmissionSchema = createInsertSchema(writingSubmissionsTable).omit({ id: true, submittedAt: true });
export type InsertWritingSubmission = z.infer<typeof insertWritingSubmissionSchema>;
export type WritingSubmission = typeof writingSubmissionsTable.$inferSelect;
