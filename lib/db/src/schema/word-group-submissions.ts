import { pgTable, serial, integer, timestamp, unique } from "drizzle-orm/pg-core";
import { studentsTable } from "./students";

export const wordGroupSubmissionsTable = pgTable(
  "word_group_submissions",
  {
    id: serial("id").primaryKey(),
    studentId: integer("student_id")
      .notNull()
      .references(() => studentsTable.id, { onDelete: "cascade" }),
    groupNumber: integer("group_number").notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [unique().on(t.studentId, t.groupNumber)],
);

export type WordGroupSubmission = typeof wordGroupSubmissionsTable.$inferSelect;
