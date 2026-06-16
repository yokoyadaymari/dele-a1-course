import { pgTable, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { studentsTable } from "./students";

export const wordTestSubmissionsTable = pgTable("word_test_submissions", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => studentsTable.id, { onDelete: "cascade" }),
  score: integer("score").notNull(),
  totalWords: integer("total_words").notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
});

export type WordTestSubmission = typeof wordTestSubmissionsTable.$inferSelect;
