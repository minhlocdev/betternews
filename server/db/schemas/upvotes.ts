import { relations } from "drizzle-orm";
import { pgTable, serial, timestamp } from "drizzle-orm/pg-core";

import { userTable } from "./auth";
import { commentTable } from "./comment";
import { postTable } from "./post";

export const postUpvoteTable = pgTable("post_upvote", {
  id: serial("id").primaryKey(),
  postId: serial("post_id").notNull(),
  userId: serial("user_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const postUpvotesRelations = relations(postUpvoteTable, ({ one }) => ({
  post: one(postTable, {
    fields: [postUpvoteTable.postId],
    references: [postTable.id],
    relationName: "postUpvotes",
  }),
  user: one(userTable, {
    fields: [postUpvoteTable.userId],
    references: [userTable.id],
    relationName: "user",
  }),
}));

export const commentUpvoteTable = pgTable("post_upvote", {
  id: serial("id").primaryKey(),
  commentId: serial("comment_id").notNull(),
  userId: serial("user_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
export const commentUpvotesRelations = relations(
  commentUpvoteTable,
  ({ one }) => ({
    comment: one(commentTable, {
      fields: [commentUpvoteTable.commentId],
      references: [commentTable.id],
      relationName: "commentUpvotes",
    }),
    user: one(userTable, {
      fields: [commentUpvoteTable.userId],
      references: [userTable.id],
      relationName: "user",
    }),
  }),
);
