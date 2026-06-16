import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";

export const curriculumUnitsTable = pgTable("curriculum_units", {
  id: serial("id").primaryKey(),
  unitNumber: integer("unit_number").notNull(),
  title: text("title").notNull(),
  theme: text("theme").notNull(),
  period: text("period").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  categories: text("categories").notNull().default("[]"),
  grammarKeywords: text("grammar_keywords").notNull().default("[]"),
  milestone: text("milestone"),
  semester: integer("semester").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
