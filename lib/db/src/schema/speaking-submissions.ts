import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { speakingTasksTable } from "./speaking-tasks";
import { studentsTable } from "./students";

export const speakingSubmissionsTable = pgTable("speaking_submissions", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => studentsTable.id, { onDelete: "cascade" }),
  taskId: integer("task_id").notNull().references(() => speakingTasksTable.id, { onDelete: "cascade" }),
  responseText: text("response_text").notNull(),
  score: integer("score"),
  feedback: text("feedback"),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertSpeakingSubmissionSchema = createInsertSchema(speakingSubmissionsTable).omit({ id: true, submittedAt: true });
export type InsertSpeakingSubmission = z.infer<typeof insertSpeakingSubmissionSchema>;
export type SpeakingSubmission = typeof speakingSubmissionsTable.$inferSelect;
