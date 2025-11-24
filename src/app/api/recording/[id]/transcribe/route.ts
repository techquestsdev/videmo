import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // TODO: wire up ai agent
  const { id } = await params;
  const body = await req.json();

  // Strip markdown code fences if present (e.g., ```json ... ```)
  let contentStr = body.content;
  if (contentStr.startsWith("```")) {
    contentStr = contentStr
      .replace(/^```(?:json)?\n?/, "")
      .replace(/\n?```$/, "");
  }

  const content = JSON.parse(contentStr);

  const transcribed = await prisma.video.update({
    where: {
      userId: id,
      source: body.filename,
    },
    data: {
      title: content.title,
      description: content.summary,
      summary: body.transcription, // Plain text for display
      srt: body.srt, // SRT format for captions
    },
  });

  if (transcribed)
    return NextResponse.json({ status: 200, message: "Recording updated" });

  return NextResponse.json({ status: 400, message: "Recording not updated" });
}
