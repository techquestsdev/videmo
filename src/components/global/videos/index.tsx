"use client";

import { getAllUserVideos } from "@/actions/workspace"
import VideoRecorderDuotone from "@/components/icons/video-recorder-duotone";
import { useQueryData } from "@/hooks/use-query-data"
import { cn } from "@/lib/utils";
import { VideosProps } from "@/types/index.type"
import VideoCard from "./video-card";

type Props = {
  folderOrWorkspaceId: string
  videosKey: string
  workspaceId: string
}

export default function Videos({ folderOrWorkspaceId, videosKey, workspaceId }: Props) {
  const { data: videoData } = useQueryData(
    [videosKey],
    () => getAllUserVideos(folderOrWorkspaceId)
  )

  const { status: videoStatus, data: videos } = videoData as VideosProps

  return (
    <div className="flex flex-col gap-4 mt-8 animate-in fade-in slide-in-from-left-4 duration-500 delay-150">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 border border-[#7320DD]/20">
            <VideoRecorderDuotone />
          </div>
          <h2 className="text-foreground text-xl font-semibold">
            Videos
          </h2>
        </div>
      </div>
      <section className={cn(videoStatus !== 200
        ? "p-5"
        : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
      )}>
        {videoStatus === 200 ? (
          videos?.map((video, index) => (
            <div
              key={video.id}
              className="animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <VideoCard
                workspaceId={workspaceId}
                {...video}
              />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4 rounded-xl border border-dashed border-border/50 col-span-full">
            <p className="text-muted-foreground">
              No Videos in Workspace
            </p>
          </div>
        )}
      </section>
    </div>
  )
}