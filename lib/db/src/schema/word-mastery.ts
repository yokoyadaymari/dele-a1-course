import { pgTable, serial, integer, timestamp, unique } from "drizzle-orm/pg-core";
import { studentsTable } from "./students";
import { wordsTable } from "./words";

export const wordMasteryTable = pgTable("word_mastery", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => studentsTable.id, { onDelete: "cascade" }),
  wordId: integer("word_id").notNull().references(() => wordsTable.id, { onDelete: "cascade" }),
  masteredAt: timestamp("mastered_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [unique().on(table.studentId, table.wordId)]);

export type WordMastery = typeof wordMasteryTable.$inferSelect;
