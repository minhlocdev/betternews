import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

import { userTable } from "./auth";
import { postTable } from "./post";
import { commentUpvoteTable } from "./upvotes";

export const commentTable = pgTable("comment", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").notNull(),
  postId: serial("post_id").notNull(),
  parentCommentId: serial("parent_comment_id").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
  depth: integer("depth").default(0).notNull(),
  commentCount: integer("comment_count").default(0).notNull(),
  points: integer("points").default(0).notNull(),
});

export const commentsRelation = relations(commentTable, ({ one, many }) => ({
  author: one(userTable, {
    fields: [commentTable.userId],
    references: [userTable.id],
    relationName: "author",
  }),
  parentComment: one(commentTable, {
    fields: [commentTable.parentCommentId],
    references: [commentTable.id],
    relationName: "childComments",
  }),
  childComments: many(commentTable, {
    relationName: "childComments",
  }),
  post: one(postTable, {
    fields: [commentTable.postId],
    references: [postTable.id],
    relationName: "post",
  }),
  commentUpvotes: many(commentUpvoteTable, {
    relationName: "commentUpvotes",
  }),
}));
