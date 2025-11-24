import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  console.log(body)
  const studio = await prisma.user.update({
    where: {
      id,
    },
    data: {
      studio: {
        update: {
          screen: body.screen,
          mic: body.mic,
          camera: body.camera,
          preset: body.preset,
        },
      },
    },
  });

  if (studio)
    return NextResponse.json({ status: 200, message: "Studio updated" });

  return NextResponse.json({ status: 400, message: "Studio not updated" });
}
