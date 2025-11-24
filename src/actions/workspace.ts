"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { sendEmail } from "./user";

export const verifyAccessToWorkspace = async ({
  workspaceId,
}: {
  workspaceId: string;
}) => {
  try {
    const user = await currentUser();
    if (!user) return { status: 403, message: "Forbidden" };

    const isUserInWorkspace = await prisma.workSpace.findUnique({
      where: {
        id: workspaceId,
        OR: [
          {
            User: {
              clerkid: user.id,
            },
          },
          {
            members: {
              every: {
                User: {
                  clerkid: user.id,
                },
              },
            },
          },
        ],
      },
    });

    if (!isUserInWorkspace) return { status: 403, message: "Forbidden" };

    return { status: 200, workspace: isUserInWorkspace };
  } catch (error) {
    return { status: 403, message: "Forbidden" };
  }
};

export async function getWorkspaceFolders(workspaceId: string) {
  try {
    const isFolders = await prisma.folder.findMany({
      where: {
        workSpaceId: workspaceId,
      },
      include: {
        _count: {
          select: {
            videos: true,
          },
        },
      },
    });

    if (isFolders && isFolders.length > 0)
      return { status: 200, data: isFolders };

    return { status: 404, data: [] };
  } catch (error) {
    return { status: 403, data: [] };
  }
}

export async function getAllUserVideos(workspaceId: string) {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const videos = await prisma.video.findMany({
      where: {
        OR: [{ workSpaceId: workspaceId }, { folderId: workspaceId }],
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
        source: true,
        processing: true,
        Folder: {
          select: {
            id: true,
            name: true,
          },
        },
        User: {
          select: {
            firstname: true,
            lastname: true,
            image: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    if (videos && videos.length > 0) return { status: 200, data: videos };
    return { status: 404, data: [] };
  } catch (error) {
    return { status: 400, data: [] };
  }
}

export async function getUserWorkspaces() {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const workspaces = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        subscription: {
          select: {
            plan: true,
          },
        },
        workspace: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
        members: {
          select: {
            WorkSpace: {
              select: {
                id: true,
                name: true,
                type: true,
              },
            },
          },
        },
      },
    });

    if (workspaces && workspaces.workspace.length > 0)
      return { status: 200, data: workspaces };

    return { status: 404, data: [] };
  } catch (error) {
    return { status: 400, data: [] };
  }
}

export async function createWorkspace(name: string) {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const authorized = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        subscription: {
          select: {
            plan: true,
          },
        },
      },
    });

    if (authorized?.subscription?.plan === "PRO") {
      const workspace = await prisma.user.update({
        where: {
          clerkid: user.id,
        },
        data: {
          workspace: {
            create: {
              name,
              type: "PUBLIC",
            },
          },
        },
      });

      if (workspace) {
        return { status: 201, data: "Workspace Created" };
      }
    }

    return { status: 401, data: "Unauthorized" };
  } catch (error) {
    return { status: 400, data: "Bad Request" };
  }
}

export async function renameFolder(folderId: string, name: string) {
  try {
    const folder = await prisma.folder.update({
      where: {
        id: folderId,
      },
      data: {
        name,
      },
    });

    if (folder) return { status: 200, data: "Folder Renamed" };

    return { status: 400, data: "Folder does not exist" };
  } catch (error) {
    return { status: 500, data: "Internal Server Error" };
  }
}

export async function createFolder(workspaceId: string) {
  try {
    const isNewFolder = await prisma.workSpace.update({
      where: {
        id: workspaceId,
      },
      data: {
        folders: {
          create: { name: "Untitled" },
        },
      },
    });

    if (isNewFolder) return { status: 200, message: "New Folder Created" };

    return { status: 400, message: "Bad Request" };
  } catch (error) {
    return { status: 500, message: "Something went wrong" };
  }
}

export async function getFolderInfo(folderId: string) {
  try {
    const folder = await prisma.folder.findUnique({
      where: {
        id: folderId,
      },
      include: {
        _count: {
          select: {
            videos: true,
          },
        },
      },
    });

    if (folder) return { status: 200, data: folder };

    return { status: 404, data: null };
  } catch (error) {
    return { status: 500, data: null };
  }
}

export async function moveVideoLocation(
  videoId: string,
  workSpaceId: string,
  folderId: string
) {
  try {
    const location = await prisma.video.update({
      where: {
        id: videoId,
      },
      data: {
        folderId: folderId || null,
        workSpaceId,
      },
    });

    if (location) return { status: 200, data: "Video moved successfully" };

    return { status: 404, data: "Workspace/Folder does not exist" };
  } catch (error) {
    return {
      status: 500,
      data: "Could not move video",
    };
  }
}

export async function getPreviewVideo(videoId: string) {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: null };

    const video = await prisma.video.findUnique({
      where: {
        id: videoId,
      },
      select: {
        title: true,
        createdAt: true,
        source: true,
        description: true,
        processing: true,
        views: true,
        summary: true,
        srt: true,
        User: {
          select: {
            firstname: true,
            lastname: true,
            image: true,
            clerkid: true,
            trial: true,
            subscription: {
              select: {
                plan: true,
              },
            },
          },
        },
      },
    });

    if (video)
      return {
        status: 200,
        data: video,
        author: user.id === video.User?.clerkid ? true : false,
      };

    return { status: 404, data: null };
  } catch (error) {
    return { status: 500, data: null };
  }
}

export async function sendEmailForFirstView(videoId: string) {
  try {
    const user = await currentUser();

    if (!user) return { status: 404, data: null };

    const firstViewSettings = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        firstView: true,
      },
    });

    if (!firstViewSettings?.firstView) {
      return;
    }

    const video = await prisma.video.findUnique({
      where: {
        id: videoId,
      },
      select: {
        title: true,
        views: true,
        User: {
          select: {
            email: true,
          },
        },
      },
    });
    if (video && video.views === 0) {
      await prisma.video.update({
        where: {
          id: videoId,
        },
        data: {
          views: video.views + 1,
        },
      });
    }

    if (!video) return;

    const emailConfig = await sendEmail(
      video.User?.email!,
      "Your video has been viewed",
      `Your video ${video.title} has been viewed for the first time`
    );

    if (emailConfig) {
      const { transporter, mailOptions } = emailConfig;
      transporter.sendMail(mailOptions, async (error: any, _: any) => {
        if (error) {
          console.log(error);
        } else {
          const notification = await prisma.user.update({
            where: {
              clerkid: user.id,
            },
            data: {
              notification: {
                create: {
                  content: mailOptions.text,
                },
              },
            },
          });
          if (notification) {
            return { status: 200, data: "Email sent" };
          }
        }
      });
    }
  } catch (error) {
    return { status: 500, data: null };
  }
}

export async function editVideoInfo(
  videoId: string,
  title: string,
  description: string
) {
  try {
    const video = await prisma.video.update({
      where: {
        id: videoId,
      },
      data: {
        title,
        description,
      },
    });

    if (video) return { status: 200, data: "Video updated" };

    return { status: 400, data: "Video not updated" };
  } catch (error) {
    return { status: 500, data: "Internal Server Error" };
  }
}

export async function getContent() {
  //TODO: add integration with CMS
  return { status: 400, data: "TODO" };
}

export async function getPosts() {
  //TODO: add integration with CMS
  return { status: 400, data: "TODO" };
}

export async function searchWorkspaces(query: string) {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const workspaces = await prisma.workSpace.findMany({
      where: {
        AND: [
          {
            OR: [{ name: { contains: query } }],
          },
          {
            OR: [
              {
                User: {
                  clerkid: user.id,
                },
              },
              {
                members: {
                  some: {
                    User: {
                      clerkid: user.id,
                    },
                  },
                },
              },
            ],
          },
        ],
      },
      select: {
        id: true,
        name: true,
      },
      take: 10,
    });

    return { status: 200, data: workspaces };
  } catch (error) {
    return { status: 403, data: [] };
  }
}

export async function searchFolders(query: string, workspaceId: string) {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    // Verify user has access to workspace
    const workspace = await prisma.workSpace.findUnique({
      where: {
        id: workspaceId,
        OR: [
          {
            User: {
              clerkid: user.id,
            },
          },
          {
            members: {
              some: {
                User: {
                  clerkid: user.id,
                },
              },
            },
          },
        ],
      },
    });

    if (!workspace) return { status: 403, data: [] };

    const folders = await prisma.folder.findMany({
      where: {
        AND: [
          {
            name: { contains: query },
          },
          {
            workSpaceId: workspaceId,
          },
        ],
      },
      select: {
        id: true,
        name: true,
      },
      take: 10,
    });

    return { status: 200, data: folders };
  } catch (error) {
    return { status: 403, data: [] };
  }
}
