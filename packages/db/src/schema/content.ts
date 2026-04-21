import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const content = sqliteTable("content", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  key: text("key").notNull().unique(), // e.g., 'about_mission', 'about_vision', 'services_intro'
  title: text("title"),
  content: text("content").notNull(),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

export type Content = typeof content.$inferSelect;
export type NewContent = typeof content.$inferInsert;
