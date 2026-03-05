import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/posts — list all published posts (with author info)
// Query params: ?published=true|false (defaults to all)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const publishedParam = searchParams.get("published");

  // Build a filter: if ?published=true or ?published=false is given, filter by it
  const where = publishedParam !== null
    ? { published: publishedParam === "true" }
    : {};

  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { id: true, name: true, avatar: true } },
      _count: { select: { comments: true } },
    },
  });

  return NextResponse.json(posts);
}

// POST /api/posts — create a new post
// Body: { title, content, authorId, published? }
export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.title || !body.content || !body.authorId) {
    return NextResponse.json(
      { error: "title, content, and authorId are required" },
      { status: 400 }
    );
  }

  // Verify the author exists
  const author = await prisma.user.findUnique({
    where: { id: body.authorId },
  });

  if (!author) {
    return NextResponse.json(
      { error: "Author not found" },
      { status: 404 }
    );
  }

  const post = await prisma.post.create({
    data: {
      title: body.title,
      content: body.content,
      published: body.published ?? false,
      authorId: body.authorId,
    },
    include: {
      author: { select: { id: true, name: true, avatar: true } },
    },
  });

  return NextResponse.json(post, { status: 201 });
}
