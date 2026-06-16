import { integer, serial, text, timestamp } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const vocabularyStageProgressTable = pgTable("vocabulary_stage_progress", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  stageNumber: integer("stage_number").notNull(),
  completed: integer("completed").notNull().default(0),
  bestScore: integer("best_score"),
  pointsEarned: integer("points_earned").notNull().default(0),
  attempts: integer("attempts").notNull().default(0),
  completedAt: timestamp("completed_at"),
});
