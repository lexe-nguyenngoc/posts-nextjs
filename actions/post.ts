"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@/generated/prisma";

import db from "@/database/db";

import { BaseError } from "@/lib/error";
import asyncHandler from "@/lib/handlers/asyncHandler";
import { createPostSchema } from "@/lib/validation";
import authenticate from "@/lib/authenticate";

const filterCriteria: Record<string, Prisma.PostOrderByWithRelationInput> = {
  latest: { createdAt: "desc" },
  topComments: { comments: { _count: "desc" } }
};

export const getPosts = asyncHandler(
  async (params: Pagination & { search?: string; filter?: string }) => {
    const { page = 1, limit = 10, search = "", filter = "latest" } = params;
    const skip = (page - 1) * limit;

    const orderBy = filterCriteria[filter] || filterCriteria.latest;
    const where = {
      OR: [{ title: { contains: search } }, { content: { contains: search } }]
    };

    const [totalItems, posts] = await Promise.all([
      db.post.count({ where }),
      db.post.findMany({
        include: { tags: true, author: true },
        where,
        orderBy,
        take: limit,
        skip
      })
    ]);

    return { pagination: { page, limit, totalItems }, posts };
  }
);

export const createNewPost = asyncHandler(async (params: CreatePostParams) => {
  const session = await authenticate();

  if (!session.isActive) throw new BaseError(401, "Unauthorized");

  const { title, content } = createPostSchema.parse(params);
  const newPost = await db.post.create({
    data: { title, content, authorId: session.user.id }
  });

  return newPost;
});

export const getPostDetail = asyncHandler(async (id: string) => {
  const post = await db.post.findFirst({
    where: { id },
    include: {
      comments: { include: { author: true }, orderBy: { createdAt: "desc" } },
      author: { select: { id: true, username: true } },
      tags: true
    }
  });

  if (!post) throw new BaseError(404, "The post is not found!");

  return post;
});

export const comment = asyncHandler(async (postId: string, content: string) => {
  const session = await authenticate();

  if (!session.isActive) throw new BaseError(401, "Unauthorized");

  const comment = await db.comment.create({
    data: { content, postId, authorId: session.user.id }
  });
  revalidatePath("/posts/" + postId);
  return comment;
});
