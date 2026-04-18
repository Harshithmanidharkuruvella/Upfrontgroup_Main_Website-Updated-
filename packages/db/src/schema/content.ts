import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const content = pgTable("content", {
  id: uuid("id").primaryKey().defaultRandom(),
  key: text("key").notNull().unique(), // e.g., 'about_mission', 'about_vision', 'services_intro'
  title: text("title"),
  content: text("content").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Content = typeof content.$inferSelect;
export type NewContent = typeof content.$inferInsert;
