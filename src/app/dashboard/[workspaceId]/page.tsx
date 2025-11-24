import { getAllUserVideos } from "@/actions/workspace";
import CreateFolder from "@/components/global/create-folder";
import CreateWorkspace from "@/components/global/create-workspace";
import Folders from "@/components/global/folders";
import { FolderInfo } from "@/components/global/folders/folder-info";
import Videos from "@/components/global/videos";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

type Props = {
  params: Promise<{ workspaceId: string }>
};

export default async function DashboardIdPage({ params }: Props) {
  const { workspaceId } = await params

  const query = new QueryClient()
  await query.prefetchQuery({
    queryKey: ["all-videos"],
    queryFn: () => getAllUserVideos(workspaceId),
  })

  return (
    <div className="animate-in fade-in duration-500">
      <Tabs defaultValue="videos" className="mt-6">
        <div className="flex w-full justify-between items-center">
          <TabsList className="bg-transparent gap-2 pl-0">
            <TabsTrigger
              className="p-[13px] px-6 rounded-full data-[state=active]:bg-gradient-to-br data-[state=active]:from-[#7320DD]/10 data-[state=active]:to-[#9D5CFF]/10 data-[state=active]:border data-[state=active]:border-[#7320DD]/30 data-[state=active]:text-[#7320DD] transition-all duration-300 hover:bg-[#252525]/50"
              value="videos"
            >
              Videos
            </TabsTrigger>
            <TabsTrigger
              className="p-[13px] px-6 rounded-full data-[state=active]:bg-gradient-to-br data-[state=active]:from-[#7320DD]/10 data-[state=active]:to-[#9D5CFF]/10 data-[state=active]:border data-[state=active]:border-[#7320DD]/30 data-[state=active]:text-[#7320DD] transition-all duration-300 hover:bg-[#252525]/50"
              value="archive"
            >
              Archive
            </TabsTrigger>
          </TabsList>
          <div className="flex gap-x-3">
            <CreateWorkspace />
            <CreateFolder workspaceId={workspaceId} />
          </div>
        </div>
        <section className="py-9">
          <TabsContent value="videos" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Folders workspaceId={workspaceId} />
            <HydrationBoundary state={dehydrate(query)}>
              <Videos
                folderOrWorkspaceId={workspaceId}
                videosKey="all-videos"
                workspaceId={workspaceId}
              />
            </HydrationBoundary>
          </TabsContent>
        </section>
      </Tabs>
    </div>
  );
}
