"use client";

import FolderDuotone from "@/components/icons/folder-duotone";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Folder from "./folder";
import { useQueryData } from "@/hooks/use-query-data";
import { getWorkspaceFolders } from "@/actions/workspace";
import { useMutationDataState } from "@/hooks/use-mutation-data";
import { FOLDERS } from "@/redux/slices/folders";
import { useDispatch } from "react-redux";

type Props = {
  workspaceId: string;
};

export type FolderProps = {
  status: number
  data: ({
    _count: {
      videos: number;
    }
  } & {
    id: string;
    name: string;
    createdAt: Date;
    workspaceId: string | null;
  })[]
}

export default function Folders({ workspaceId }: Props) {
  const dispatch = useDispatch()

  // get folders
  const { data, isFetched } = useQueryData(
    ["workspace-folders"],
    () => getWorkspaceFolders(workspaceId),
  )

  const { latestVariables } = useMutationDataState(["create-folder"])

  const { status, data: folders } = data as FolderProps

  if (isFetched && folders) {
    dispatch(FOLDERS({ folders: folders }))
  }

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 border border-[#7320DD]/20">
            <FolderDuotone />
          </div>
          <h2 className="text-foreground text-xl font-semibold">
            Folders
          </h2>
        </div>
        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#7320DD] transition-colors duration-200 group">
          <span>See All</span>
          <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
      <section className={cn(status !== 200 && "justify-center", "flex items-center gap-4 overflow-x-auto w-full pb-2")}>
        {status !== 200 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 rounded-xl border border-dashed border-border/50 w-full">
            <p className="text-muted-foreground">
              No folders in workspace
            </p>
          </div>
        ) : (
          <>
            {latestVariables && latestVariables.status === "pending" && (
              <Folder
                id={latestVariables.variables.id}
                name={latestVariables.variables.name}
                optimistic
              />
            )}
            {folders.map((folder, index) => (
              <div
                key={folder.id}
                className="animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Folder
                  id={folder.id}
                  name={folder.name}
                  count={folder._count.videos}
                />
              </div>
            ))}
          </>
        )}
      </section>
    </div >
  )
}
