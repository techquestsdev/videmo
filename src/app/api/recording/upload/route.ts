import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { status: 401, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const workspaceId = formData.get("workspaceId") as string;
    const folderId = formData.get("folderId") as string | null;

    if (!file) {
      return NextResponse.json(
        { status: 400, message: "No file provided" },
        { status: 400 }
      );
    }

    if (!workspaceId) {
      return NextResponse.json(
        { status: 400, message: "Workspace ID is required" },
        { status: 400 }
      );
    }

    // Verify workspace access
    const workspace = await prisma.workSpace.findFirst({
      where: {
        id: workspaceId,
        OR: [
          { userId },
          {
            members: {
              some: {
                userId,
              },
            },
          },
        ],
      },
      select: {
        id: true,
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

    if (!workspace) {
      return NextResponse.json(
        { status: 403, message: "Access denied to workspace" },
        { status: 403 }
      );
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filename = `${timestamp}-${originalName}`;

    // Convert file to buffer
    const bytes = await file.arrayBuffer();

    // Send to server for processing and S3 upload
    const serverUrl = process.env.SERVER_HOST || "http://localhost:5000";
    const uploadResponse = await fetch(
      `${serverUrl}/api/upload?userId=${userId}&filename=${filename}`,
      {
        method: "POST",
        headers: {
          "Content-Type": file.type,
        },
        body: bytes,
      }
    );

    if (!uploadResponse.ok) {
      const errorData = await uploadResponse.json().catch(() => ({}));
      console.error("Server upload failed:", errorData);
      return NextResponse.json(
        {
          status: 500,
          message: errorData.message || "Failed to upload to server",
        },
        { status: 500 }
      );
    }

    const uploadData = await uploadResponse.json();

    // Create video record in database
    const video = await prisma.video.create({
      data: {
        source: filename,
        userId,
        workSpaceId: workspaceId,
        folderId: folderId || null,
        processing: true,
      },
      select: {
        id: true,
        source: true,
        processing: true,
      },
    });

    return NextResponse.json({
      status: 200,
      message: "Video uploaded successfully",
      data: {
        videoId: video.id,
        filename: video.source,
        processing: video.processing,
        plan: uploadData.plan,
      },
    });
  } catch (error) {
    console.error("Error uploading video:", error);
    return NextResponse.json(
      { status: 500, message: "Internal server error" },
      { status: 500 }
    );
  }
}
