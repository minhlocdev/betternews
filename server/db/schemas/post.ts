import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

import { userTable } from "./auth";
import { commentTable } from "./comment";
import { postUpvoteTable } from "./upvotes";

export const postTable = pgTable("post", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  title: text("title").notNull(),
  ull: text("url"),
  content: text("content"),
  points: integer("points").default(0).notNull(),
  commentCount: integer("points").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const postsRelation = relations(postTable, ({ one, many }) => ({
  author: one(userTable, {
    fields: [postTable.userId],
    references: [userTable.id],
    relationName: "author",
  }),
  postUpvotes: many(postUpvoteTable, {
    relationName: "postUpvotes",
  }),
  comments: many(commentTable),
}));
