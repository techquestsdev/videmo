"use client";

import { getPreviewVideo, sendEmailForFirstView } from "@/actions/workspace";
import { useQueryData } from "@/hooks/use-query-data";
import { VideoProps } from "@/types/index.type";
import { useRouter } from "next/navigation";
import CopyLink from "../copy-link";
import RichLink from "../rich-link";
import DownloadVideo from "../download-video";
import CustomVideoPlayer from "../custom-video-player";
import { truncateString } from "@/lib/utils";
import TabMenu from "../../tabs";
import AiTools from "../../ai-tools";
import VideoTranscript from "../../video-transcript";
import { TabsContent } from "@/components/ui/tabs";
import Activities from "../../activities";
import { useEffect, useState, useRef } from "react";
import EditVideo from "../edit";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createVttBlobUrl } from "@/lib/srt-to-vtt";

type Props = {
  videoId: string;
};

export default function VideoPreview({ videoId }: Props) {
  const route = useRouter();
  const [captionsUrl, setCaptionsUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { data } = useQueryData([
    "preview-video"],
    () => getPreviewVideo(videoId)
  );

  const notifyFirstView = async () => await sendEmailForFirstView(videoId)

  const { data: video, status, author } = data as VideoProps

  useEffect(() => {
    if (status !== 200) route.push("/404");
  }, [status, route]);

  const daysAgo = video?.createdAt
    ? Math.floor(
      (new Date().getTime() - new Date(video.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    )
    : null;

  useEffect(() => {
    if (!video) return;
    if (video.views === 0) {
      notifyFirstView();
    }
    return () => {
      notifyFirstView();
    }
  }, [video]);

  // Create VTT blob URL from SRT when video data is available
  useEffect(() => {
    // Cleanup previous blob URL
    if (captionsUrl) {
      URL.revokeObjectURL(captionsUrl);
      setCaptionsUrl(null);
    }

    // Pause and reset video when switching
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.load(); // Force reload of video element
    }

    if (video?.srt) {
      const url = createVttBlobUrl(video.srt);
      setCaptionsUrl(url);
    }

    // Cleanup on unmount or when videoId changes
    return () => {
      if (captionsUrl) {
        URL.revokeObjectURL(captionsUrl);
      }
    };
  }, [videoId, video?.srt]); // Added videoId as dependency

  if (!video) {
    return (
      <div className="flex justify-center items-center h-full text-muted-foreground">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:col-span-2 gap-y-6">
        {/* Header Card */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-left-4 duration-500">
          <CardHeader>
            <div className="flex gap-x-5 items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-3xl md:text-4xl">
                  {video.title}
                </CardTitle>
                <CardDescription className="mt-3">
                  <span className="flex gap-x-3">
                    <span className="capitalize">
                      {video.User?.firstname} {video.User?.lastname}
                    </span>
                    <span className="text-muted-foreground/70">
                      {daysAgo === 0 ? "Today" : `${daysAgo} days ago`}
                    </span>
                  </span>
                </CardDescription>
              </div>
              <div className="flex gap-x-2 items-center">
                {author && (
                  <>
                    <EditVideo
                      videoId={videoId}
                      title={video.title as string}
                      description={video.description as string}
                    />
                    <DownloadVideo
                      variant="outline"
                      className="rounded-lg"
                      source={video.source}
                      title={video.title as string}
                    />
                  </>
                )}
                <CopyLink
                  variant="outline"
                  className="rounded-lg"
                  videoId={videoId}
                />
                <RichLink
                  description={truncateString(video.description as string, 150)}
                  id={videoId}
                  source={video.source}
                  title={video.title as string}
                />
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Video Player Card */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden animate-in fade-in slide-in-from-left-4 duration-500 delay-100">
          <CardContent className="p-0">
            <div className="relative bg-black">
              <video
                ref={videoRef}
                key={videoId}
                preload="metadata"
                className="w-full aspect-video"
                controls
                crossOrigin="anonymous"
                playsInline
              >
                <source
                  src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#1`}
                  type="video/webm"
                />
                {captionsUrl && (
                  <track
                    kind="subtitles"
                    label="English"
                    srcLang="en"
                    src={captionsUrl}
                    default
                  />
                )}
                Your browser does not support the video tag.
              </video>
            </div>
            {/*  TODO: Replace with CustomVideoPlayer  */}
            {/* <CustomVideoPlayer
              videoSource={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#1`}
              captionsUrl={captionsUrl}
              title={video.title as string}
            /> */}
          </CardContent>
        </Card>

        {/* Description Card */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-left-4 duration-500 delay-200">
          <CardHeader>
            <div className="flex gap-x-5 items-center justify-between">
              <CardTitle className="text-lg md:text-xl">
                Description
              </CardTitle>
              {author && (
                <EditVideo
                  videoId={videoId}
                  title={video.title as string}
                  description={video.description as string}
                />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {video.description}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1 flex flex-col gap-y-6">
        {/* Tabs Card */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-right-4 duration-500">
          <CardContent className="pt-6">
            {video.User?.subscription?.plan !== 'PRO' ? (
              <TabMenu
                defaultValue="Ai tools"
                triggers={[
                  "Ai tools", "Activity", "Transcript"
                ]}
              >
                <TabsContent value="Ai tools">
                  <AiTools
                    videoId={videoId}
                    trial={video.User?.trial!}
                    plan={video.User?.subscription?.plan!}
                  />
                </TabsContent>
                <TabsContent value="Activity">
                  <Activities
                    author={video.User?.firstname as string}
                    videoId={videoId}
                  />
                </TabsContent>
                <TabsContent value="Transcript">
                  <VideoTranscript
                    transcript={video.summary}
                  />
                </TabsContent>
              </TabMenu>
            ) : (
              <TabMenu
                defaultValue="Activity"
                triggers={[
                  "Activity", "Transcript"
                ]}
              >
                <TabsContent value="Activity">
                  <Activities
                    author={video.User?.firstname as string}
                    videoId={videoId}
                  />
                </TabsContent>
                <TabsContent value="Transcript">
                  <VideoTranscript
                    transcript={video.summary}
                  />
                </TabsContent>
              </TabMenu>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}