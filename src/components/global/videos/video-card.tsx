"use client";

import Loader from "../loader";
import CardMenu from "./video-card-menu";
import CopyLink from "./copy-link";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Share2, User } from "lucide-react";

type Props = {
  User: {
    firstname: string | null;
    lastname: string | null;
    image: string | null;
  } | null;
  id: string;
  Folder: {
    id: string;
    name: string;
  } | null;
  createdAt: Date;
  title: string | null;
  source: string;
  processing: boolean;
  workspaceId: string;
};

export default function VideoCard(
  props: Props
) {
  const daysAgo = Math.floor(
    (new Date().getTime() - new Date(props.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Loader
      className="bg-card/50 backdrop-blur-sm flex justify-center items-center border border-border/50 rounded-xl"
      state={props.processing}
    >
      <div className="group overflow-hidden cursor-pointer bg-card/50 backdrop-blur-sm relative border border-border/50 flex flex-col rounded-xl hover:border-[#7320DD]/30 hover:shadow-xl hover:shadow-[#7320DD]/10 transition-all duration-300">
        <div className="absolute top-3 right-3 z-50 gap-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex">
          <CardMenu
            videoId={props.id}
            currentFolder={props.Folder?.id}
            currentWorkspace={props.workspaceId}
            currentFolderName={props.Folder?.name}
          />
          <CopyLink
            className="p-[5px] h-5 hover:bg-[#7320DD]/10 bg-background/80 backdrop-blur-sm rounded-lg transition-colors duration-200"
            videoId={props.id}
          />
        </div>
        <Link
          // href={`/preview/${props.id}`}
          href={`/dashboard/${props.workspaceId}/video/${props.id}`}
          className="flex flex-col justify-between h-full"
        >
          <div className="relative overflow-hidden rounded-t-xl">
            <video
              controls={false}
              preload="metadata"
              className="w-full aspect-video opacity-50 group-hover:opacity-70 transition-opacity duration-300 z-20"
            >
              <source src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/preview/${props.source}#t=1`} />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#7320DD]/0 to-[#9D5CFF]/0 group-hover:from-[#7320DD]/5 group-hover:to-[#9D5CFF]/5 transition-all duration-300" />
          </div>
          <div className="px-5 py-4 flex flex-col gap-3 z-20 bg-gradient-to-b from-transparent to-background/50">
            <h2 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-[#7320DD] transition-colors duration-300">
              {props.title}
            </h2>
            <div className="flex gap-x-2 items-center">
              <Avatar className="w-8 h-8 ring-2 ring-border/50 group-hover:ring-[#7320DD]/50 transition-all duration-300">
                <AvatarImage src={props.User?.image as string} />
                <AvatarFallback className="bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                  <User className="size-4 text-[#7320DD]" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="capitalize text-xs text-foreground font-medium">
                  {props.User?.firstname} {props.User?.lastname}
                </p>
                <p className="text-muted-foreground text-xs flex items-center">
                  {daysAgo === 0 ? "Today" : `${daysAgo} ${daysAgo === 1 ? 'day' : 'days'} ago`}
                </p>
              </div>
            </div>
            <div className="pt-2 border-t border-border/50 group-hover:border-[#7320DD]/20 transition-colors duration-300">
              <span className="flex gap-x-2 items-center">
                <Share2 className="text-muted-foreground size-3 group-hover:text-[#7320DD]/70 transition-colors duration-300" />
                <p className="text-xs text-muted-foreground capitalize group-hover:text-[#7320DD]/70 transition-colors duration-300">
                  {props.User?.firstname}'s Workspace
                </p>
              </span>
            </div>
          </div>
        </Link>
      </div>
    </Loader >
  )
}