"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import nodemailer from "nodemailer";
// import { stripe } from "@/lib/stripe";

export async function sendEmail(
  to: string,
  subject: string,
  text: string,
  html?: string
) {
  // Check if email credentials are configured
  if (!process.env.MAILER_EMAIL || !process.env.MAILER_PASSWORD) {
    console.warn("⚠️  Email credentials not configured. Skipping email send.");
    return null;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.MAILER_EMAIL,
      pass: process.env.MAILER_PASSWORD,
    },
  });

  const mailOptions = {
    to,
    subject,
    text,
    html,
  };

  return {
    transporter,
    mailOptions,
  };
}

export const onAuthenticateUser = async () => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        status: 401,
        message: "Unauthorized",
      };
    }

    const userExists = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      include: {
        workspace: {
          where: {
            User: {
              clerkid: user.id,
            },
          },
        },
      },
    });

    if (userExists) {
      return {
        status: 200,
        data: userExists,
      };
    }

    const newUser = await prisma.user.create({
      data: {
        clerkid: user.id,
        email: user.emailAddresses[0].emailAddress,
        firstname: user.fullName,
        lastname: user.lastName,
        image: user.imageUrl,
        studio: {
          create: {},
        },
        subscription: {
          create: {},
        },
        workspace: {
          create: {
            name: `${user.fullName}'s Workspace`,
            type: "PERSONAL",
          },
        },
      },
      include: {
        workspace: {
          where: {
            User: {
              clerkid: user.id,
            },
          },
        },
        subscription: {
          select: {
            plan: true,
          },
        },
      },
    });

    if (!newUser) {
      return {
        status: 400,
        message: "Bad Request",
      };
    }

    return {
      status: 201,
      data: newUser,
    };
  } catch (error) {
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
};

export async function getUserNotifications() {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const notifications = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        notification: true,
        _count: {
          select: {
            notification: true,
          },
        },
      },
    });

    if (notifications && notifications.notification.length > 0)
      return { status: 200, data: notifications };

    return { status: 404, data: [] };
  } catch (error) {
    return { status: 400, data: [] };
  }
}

export async function searchUsers(query: string) {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const users = await prisma.user.findMany({
      where: {
        OR: [
          { firstname: { contains: query } },
          { lastname: { contains: query } },
          { email: { contains: query } },
        ],
        NOT: [
          {
            clerkid: user.id,
          },
        ],
      },
      select: {
        id: true,
        subscription: {
          select: {
            plan: true,
          },
        },
        firstname: true,
        lastname: true,
        image: true,
        email: true,
      },
    });

    if (users && users.length > 0) return { status: 200, data: users };

    return { status: 404, data: [] };
  } catch (error) {
    return { status: 400, data: [] };
  }
}

export async function getPaymentInfo() {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    const paymentInfo = await prisma.user.findUnique({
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

    if (paymentInfo) return { status: 200, data: paymentInfo };

    return { status: 404, data: null };
  } catch (error) {
    return { status: 400, data: null };
  }
}

export const enableFirstView = async (state: boolean) => {
  try {
    const user = await currentUser();

    if (!user) return { status: 404, data: "User not found" };

    const view = await prisma.user.update({
      where: {
        clerkid: user.id,
      },
      data: {
        firstView: state,
      },
    });

    if (view) {
      return { status: 200, data: "Setting updated" };
    }
  } catch (error) {
    return { status: 400, data: "Error updating setting" };
  }
};

export async function getFirstView() {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: false };

    const userData = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        firstView: true,
      },
    });

    if (userData) return { status: 200, data: userData.firstView };

    return { status: 400, data: false };
  } catch (error) {
    return { status: 400, data: false };
  }
}

export async function createCommentAndReply(
  userId: string,
  comment: string,
  videoId: string,
  commentId?: string | undefined
) {
  try {
    if (commentId) {
      const reply = await prisma.comment.update({
        where: {
          id: commentId,
        },
        data: {
          reply: {
            create: {
              comment,
              userId,
              videoId,
            },
          },
        },
      });

      if (reply) return { status: 200, data: "Reply added" };
    }

    const newComment = await prisma.video.update({
      where: {
        id: videoId,
      },
      data: {
        Comment: {
          create: {
            comment,
            userId,
          },
        },
      },
    });

    if (newComment) return { status: 200, data: "Comment added" };

    return { status: 400, data: "Error adding comment" };
  } catch (error) {
    return { status: 400, data: "Error adding reply" };
  }
}

export async function getUserProfile() {
  try {
    const user = await currentUser();

    if (!user) return { status: 404, data: null };

    const userProfile = await prisma.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        image: true,
        id: true,
      },
    });

    if (userProfile) return { status: 200, data: userProfile };

    return { status: 404, data: null };
  } catch (error) {
    return { status: 400, data: null };
  }
}

export async function getVideoComments(id: string) {
  try {
    const comments = await prisma.comment.findMany({
      where: {
        OR: [{ videoId: id }, { commentId: id }],
        commentId: null,
      },
      include: {
        reply: {
          include: {
            User: true,
          },
        },
        User: true,
      },
    });

    return { status: 200, data: comments };
  } catch (error) {
    return { status: 400, data: null };
  }
}

export async function inviteMembers(
  workspaceId: string,
  userId: string,
  email: string
) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        clerkid: userId,
      },
    });

    if (!user) return { status: 404, data: "User not found" };

    const senderInfo = await prisma.user.findUnique({
      where: {
        clerkid: userId,
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
      },
    });

    if (senderInfo?.id) {
      const workspace = await prisma.workSpace.findUnique({
        where: {
          id: workspaceId,
        },
        select: {
          name: true,
        },
      });
      if (workspace) {
        const invite = await prisma.invite.create({
          data: {
            senderId: senderInfo?.id,
            recieverId: userId,
            workSpaceId: workspaceId,
            content: `You have been invited to join ${workspace.name} workspace, click the link to join`,
          },
          select: {
            id: true,
          },
        });

        await prisma.user.update({
          where: {
            clerkid: userId,
          },
          data: {
            notification: {
              create: {
                content: `${user.firstname} ${user.lastname} has invited ${senderInfo.firstname} ${senderInfo.lastname} to join ${workspace.name} workspace`,
              },
            },
          },
        });

        if (invite) {
          const emailConfig = await sendEmail(
            email,
            "You got an invitation",
            `You have been invited to join ${workspace.name} workspace, click the link to join`,
            `<a href="${process.env.NEXT_PUBLIC_BASE_URL}/invite/${invite.id}" style="background-color: #000; padding: 5px 10px; border-radius: 10px;">Join Workspace</a>`
          );

          if (emailConfig) {
            const { transporter, mailOptions } = emailConfig;
            transporter.sendMail(mailOptions, (error: any, info: any) => {
              if (error) {
                console.log("error", error);
              } else {
                console.log("success", info);
              }
            });
          }

          return { status: 200, data: "Invite sent" };
        }

        return { status: 400, data: "Error sending invite" };
      }

      return { status: 404, data: "Workspace not found" };
    }

    return { status: 404, data: "User not found" };
  } catch (error) {
    return { status: 400, data: "Error sending invite" };
  }
}

export async function acceptInvite(id: string) {
  try {
    const user = await currentUser();

    if (!user) return { status: 404, data: "User not found" };

    const invite = await prisma.invite.findUnique({
      where: {
        id,
      },
      select: {
        workSpaceId: true,
        reciever: {
          select: {
            clerkid: true,
          },
        },
      },
    });

    if (user.id !== invite?.reciever?.clerkid) {
      return { status: 401, data: "Unauthorized" };
    }

    const accept = prisma.invite.update({
      where: {
        id,
      },
      data: {
        accepted: true,
      },
    });

    const updateMember = prisma.user.update({
      where: {
        clerkid: user.id,
      },
      data: {
        members: {
          create: {
            workSpaceId: invite?.workSpaceId,
          },
        },
      },
    });

    const memberTransaction = await prisma.$transaction([accept, updateMember]);

    if (memberTransaction) return { status: 200, data: "Invite accepted" };

    return { status: 404, data: "Invite not found" };
  } catch (error) {
    return { status: 400, data: "Error accepting invite" };
  }
}

// export async function completeSubscription(sessions_id: string) {
//   try {
//     const user = await currentUser();
//     if (!user) return { status: 404, data: null };

//     const session = await stripe.checkout.sessions.retrieve(sessions_id);
//     if (session) {
//       const customer = await prisma.user.update({
//         where: {
//           clerkid: user.id,
//         },
//         data: {
//           subscription: {
//             update: {
//               data: {
//                 customerId: session.customer as string,
//                 plan: "PRO",
//               },
//             },
//           },
//         },
//       });

//       if (customer) {
//         return { status: 200, data: customer };
//       }

//       return { status: 500, data: null };
//     }

//     return { status: 500, data: null };
//   } catch (error) {
//     return { status: 500, data: null };
//   }
// }
