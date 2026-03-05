import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// PUT /api/messages/[id] — mark a message as read
export async function PUT(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const message = await prisma.message.update({
    where: { id },
    data: { read: true },
  });

  return NextResponse.json(message);
}

// DELETE /api/messages/[id] — delete a message
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.message.delete({ where: { id } });

  return NextResponse.json({ message: "Message deleted" });
}
