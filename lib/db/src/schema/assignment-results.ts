import { pgTable, serial, timestamp, integer, unique } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { studentsTable } from "./students";
import { assignmentsTable } from "./assignments";

export const assignmentResultsTable = pgTable("assignment_results", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull().references(() => studentsTable.id, { onDelete: "cascade" }),
  assignmentId: integer("assignment_id").notNull().references(() => assignmentsTable.id, { onDelete: "cascade" }),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [unique().on(t.studentId, t.assignmentId)]);

export const insertAssignmentResultSchema = createInsertSchema(assignmentResultsTable).omit({ id: true, completedAt: true });
export type InsertAssignmentResult = z.infer<typeof insertAssignmentResultSchema>;
export type AssignmentResult = typeof assignmentResultsTable.$inferSelect;
