"use client";

import { usePathname, useRouter } from "next/navigation";
import Loader from "../loader";
import FolderDuotone from "@/components/icons/folder-duotone";
import { FocusEventHandler, useRef, useState } from "react";
import { useMutationData, useMutationDataState } from "@/hooks/use-mutation-data";
import { renameFolder } from "@/actions/workspace";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type Props = {
  name: string;
  id: string;
  optimistic?: boolean;
  count?: number;
}

export default function Folder({
  name, id, optimistic, count
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const folderCardRef = useRef<HTMLDivElement | null>(null);

  const rename = () => setOnRename(true);
  const renamed = () => setOnRename(false);

  const pathName = usePathname();
  const router = useRouter();
  const [onRename, setOnRename] = useState(false);

  //optimistic
  const { mutate, isPending } = useMutationData(
    ["rename-folder"],
    (data: { name: string }) => renameFolder(id, data.name),
    "workspace-folders",
    renamed
  );

  const { latestVariables } = useMutationDataState(["rename-folder"])

  const handleFolderClick = () => {
    if (onRename) return;
    router.push(`${pathName}/folder/${id}`);
  }

  const handleNameDoubleClick = (e: React.MouseEvent<HTMLParagraphElement>) => {
    e.stopPropagation();
    rename();
  }

  const updateFolderName = (e: React.FocusEvent<HTMLInputElement>) => {
    if (inputRef.current && folderCardRef.current) {
      if (inputRef.current.value) {
        mutate({ name: inputRef.current.value, id });
      } else {
        renamed();
      }
    }
  }

  return (
    <div
      className={cn(
        optimistic && "opacity-60",
        "group flex hover:bg-gradient-to-br hover:from-[#7320DD]/5 hover:to-[#9D5CFF]/5 hover:border-[#7320DD]/30 cursor-pointer transition-all duration-300 items-center gap-3 justify-between min-w-[250px] py-4 px-4 rounded-xl border border-border/50 backdrop-blur-sm hover:shadow-lg hover:shadow-[#7320DD]/10"
      )}
      onClick={handleFolderClick}
      ref={folderCardRef}
    >
      <Loader state={isPending} >
        <div className="flex items-center gap-3 flex-1">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 group-hover:scale-110 transition-transform duration-300">
            <FolderDuotone />
          </div>
          <div className="flex flex-col gap-[1px]">
            {onRename ? (
              <Input
                onBlur={updateFolderName}
                autoFocus
                placeholder={name}
                className="border-none text-base w-full outline-none text-foreground bg-transparent p-0"
                ref={inputRef}
              />
            ) : (
              <p
                className="text-foreground font-medium group-hover:text-[#7320DD] transition-colors duration-300"
                onDoubleClick={handleNameDoubleClick}
                onClick={(e) => e.stopPropagation()}
              >
                {latestVariables &&
                  latestVariables.status === "pending" &&
                  latestVariables.variables.id === id
                  ? latestVariables.variables.name
                  : name}
              </p>
            )}
            <span className="text-sm text-muted-foreground">
              {count || 0} {count === 1 ? 'Video' : 'Videos'}
            </span>
          </div>
        </div>
      </Loader>
    </div >
  )
}