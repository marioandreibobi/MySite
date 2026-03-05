import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/posts/[id]/comments — list all comments for a post
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: postId } = await params;

  // Check the post exists
  const post = await prisma.post.findUnique({ where: { id: postId } });

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const comments = await prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, name: true, avatar: true } },
    },
  });

  return NextResponse.json(comments);
}

// POST /api/posts/[id]/comments — add a comment to a post
// Body: { text, authorId }
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: postId } = await params;
  const body = await request.json();

  if (!body.text || !body.authorId) {
    return NextResponse.json(
      { error: "text and authorId are required" },
      { status: 400 }
    );
  }

  // Check the post exists
  const post = await prisma.post.findUnique({ where: { id: postId } });

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const comment = await prisma.comment.create({
    data: {
      text: body.text,
      postId,
      authorId: body.authorId,
    },
    include: {
      author: { select: { id: true, name: true, avatar: true } },
    },
  });

  return NextResponse.json(comment, { status: 201 });
}
