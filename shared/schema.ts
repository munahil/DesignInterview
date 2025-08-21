import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const questions = pgTable("questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  requirements: jsonb("requirements").notNull(), // array of strings
  scale: text("scale").notNull(),
  category: text("category").notNull(), // social, ecommerce, chat, streaming, data
  difficulty: text("difficulty").notNull(), // easy, medium, hard
  timeLimit: integer("time_limit").default(45), // minutes
});

export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  questionId: varchar("question_id").references(() => questions.id).notNull(),
  questionTitle: text("question_title").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time"),
  duration: integer("duration"), // seconds
  status: text("status").notNull().default("active"), // active, paused, completed
  canvasData: jsonb("canvas_data"), // serialized canvas state
});

export const canvasComponents = pgTable("canvas_components", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => sessions.id).notNull(),
  type: text("type").notNull(), // client, loadbalancer, database, etc.
  label: text("label").notNull(),
  x: integer("x").notNull(),
  y: integer("y").notNull(),
  width: integer("width").default(120),
  height: integer("height").default(80),
  properties: jsonb("properties"), // additional component-specific data
});

export const insertQuestionSchema = createInsertSchema(questions).omit({
  id: true,
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
});

export const insertCanvasComponentSchema = createInsertSchema(canvasComponents).omit({
  id: true,
});

export type Question = typeof questions.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;
export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;
export type CanvasComponent = typeof canvasComponents.$inferSelect;
export type InsertCanvasComponent = z.infer<typeof insertCanvasComponentSchema>;
