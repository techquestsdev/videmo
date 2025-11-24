import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await req.json();
    const { id } = await params;

    const personaWorkspaceID = await prisma.user.findUnique({
      where: {
        id,
      },
      select: {
        workspace: {
          where: {
            type: "PERSONAL",
          },
          select: {
            id: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!personaWorkspaceID)
      return NextResponse.json({
        status: 400,
        message: "User not found",
      });

    if (personaWorkspaceID.workspace.length === 0)
      return NextResponse.json({
        status: 400,
        message: "Workspace not found",
      });

    if (!body.filename)
      return NextResponse.json({
        status: 400,
        message: "Filename is required",
      });

    const startProcessingVideo = await prisma.workSpace.update({
      where: {
        id: personaWorkspaceID.workspace[0].id,
      },
      data: {
        videos: {
          create: {
            source: body.filename,
            userId: id,
          },
        },
      },
      select: {
        User: {
          select: {
            subscription: {
              select: {
                plan: true,
              },
            },
          },
        },
      },
    });

    if (startProcessingVideo)
      return NextResponse.json({
        status: 200,
        message: "Video processing started",
        plan: startProcessingVideo.User?.subscription?.plan,
      });

    return NextResponse.json({
      status: 400,
      message: "Video processing not started",
    });
  } catch (error) {
    console.log("Error in processing video", error);
    return NextResponse.json({
      status: 500,
      message: "Internal Server Error",
    });
  }
}
