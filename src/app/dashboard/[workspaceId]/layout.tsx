import { getUserNotifications, onAuthenticateUser } from "@/actions/user"
import { getAllUserVideos, getUserWorkspaces, getWorkspaceFolders, verifyAccessToWorkspace } from "@/actions/workspace"
import GlobalHeader from "@/components/global/global-header"
import Sidebar from "@/components/global/sidebar"
import { query } from "@/lib/query-client"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import { redirect } from "next/navigation"

type Props = {
  params: { workspaceId: string }
  children: React.ReactNode
}
export default async function DashboardIdLayout({ params, children }: Props) {
  const { workspaceId } = await params
  const auth = await onAuthenticateUser()

  if (!auth.data?.workspace) redirect("/auth/sign-in")
  if (!auth.data?.workspace.length) redirect("/auth/sign-in")

  const hasAccess = await verifyAccessToWorkspace({ workspaceId: workspaceId })

  if (hasAccess.status !== 200) redirect(`/dashboard/${auth.data?.workspace[0].id}`)

  if (!hasAccess.workspace) redirect("/auth/sign-in")

  await query.prefetchQuery({
    queryKey: ["workspace-folders"],
    queryFn: () => getWorkspaceFolders(workspaceId)
  })
  await query.prefetchQuery({
    queryKey: ["user-videos"],
    queryFn: () => getAllUserVideos(workspaceId)
  })
  await query.prefetchQuery({
    queryKey: ["user-workspaces"],
    queryFn: () => getUserWorkspaces()
  })
  await query.prefetchQuery({
    queryKey: ["user-notifications"],
    queryFn: () => getUserNotifications()
  })

  return (
    <HydrationBoundary state={dehydrate(query)}>
      <div className="flex h-screen w-screen">
        <Sidebar activeWorkspaceId={workspaceId} />
        <div className="w-full pt-28 p-6 overflow-y-scroll overflow-x-hidden">
          <GlobalHeader workspace={hasAccess.workspace} />
          <div className="mt-4">
            {children}
          </div>
        </div>
      </div>
    </HydrationBoundary>
  );
}
