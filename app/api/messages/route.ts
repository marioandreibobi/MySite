import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/messages?userId=xxx — get all conversations for a user
// Returns messages grouped by the other participant, newest first.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json(
      { error: "userId query parameter is required" },
      { status: 400 }
    );
  }

  // Fetch all messages where the user is sender OR receiver
  const messages = await prisma.message.findMany({
    where: {
      OR: [
        { senderId: userId },
        { receiverId: userId },
      ],
    },
    orderBy: { createdAt: "desc" },
    include: {
      sender: { select: { id: true, name: true, avatar: true } },
      receiver: { select: { id: true, name: true, avatar: true } },
    },
  });

  return NextResponse.json(messages);
}

// POST /api/messages — send a new message
// Body: { senderId, receiverId, text }
export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.senderId || !body.receiverId || !body.text) {
    return NextResponse.json(
      { error: "senderId, receiverId, and text are required" },
      { status: 400 }
    );
  }

  // Verify both users exist
  const [sender, receiver] = await Promise.all([
    prisma.user.findUnique({ where: { id: body.senderId } }),
    prisma.user.findUnique({ where: { id: body.receiverId } }),
  ]);

  if (!sender || !receiver) {
    return NextResponse.json(
      { error: "Sender or receiver not found" },
      { status: 404 }
    );
  }

  const message = await prisma.message.create({
    data: {
      text: body.text,
      senderId: body.senderId,
      receiverId: body.receiverId,
    },
    include: {
      sender: { select: { id: true, name: true, avatar: true } },
      receiver: { select: { id: true, name: true, avatar: true } },
    },
  });

  return NextResponse.json(message, { status: 201 });
}
