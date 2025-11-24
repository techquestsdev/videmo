import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  const completeProcessing = await prisma.video.update({
    where: {
      userId: id,
      source: body.filename,
    },
    data: {
      processing: false,
    },
  });

  if (completeProcessing)
    return NextResponse.json({ status: 200, message: "Recording complete" });

  return NextResponse.json({ status: 400, message: "Recording not complete" });
}
