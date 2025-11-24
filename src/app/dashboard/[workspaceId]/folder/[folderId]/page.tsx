import { getAllUserVideos, getFolderInfo } from "@/actions/workspace"
import { FolderInfo } from "@/components/global/folders/folder-info"
import Videos from "@/components/global/videos"
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"

type Props = {
  params: Promise<{
    folderId: string
    workspaceId: string
  }>
}

export default async function FolderIdPage({ params }: Props) {
  const { folderId, workspaceId } = await params
  const query = new QueryClient()
  await query.prefetchQuery({
    queryKey: ["folder-videos"],
    queryFn: () => getAllUserVideos(folderId),
  })

  await query.prefetchQuery({
    queryKey: ["folder-info"],
    queryFn: () => getFolderInfo(folderId),
  })

  return (
    <HydrationBoundary state={dehydrate(query)}>
      <FolderInfo folderId={folderId} />
      <Videos
        folderOrWorkspaceId={folderId}
        videosKey="folder-videos"
        workspaceId={workspaceId}
      />
    </HydrationBoundary>
  )
}
