"use client"

import { WorkSpace } from "@prisma/client";
import { usePathname } from "next/navigation";

type Props = {
  workspace: WorkSpace;
}

export default function GlobalHeader({
  workspace }: Props
) {
  const pathName = usePathname().split(`/dashboard/${workspace.id}`)[1];

  return (
    <article className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-4 duration-500">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {workspace.type}
      </span>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
        {
          pathName && !pathName.includes("folder") && !pathName.includes("video") ? pathName.charAt(1).toUpperCase() + pathName.slice(2).toLowerCase() : pathName.includes("video") ? "" : "My Library"
        }
      </h1>
    </article>
  )

  // return (
  //   <article className="flex flex-col gap-2">
  //     <span className="text-[#707070] text-xs">
  //       {pathName.includes('video') ? '' : workspace.type.toLocaleUpperCase()}
  //     </span>
  //     <h1 className="text-4xl font-bold">
  //       {pathName && !pathName.includes('folder') && !pathName.includes('video')
  //         ? pathName.charAt(1).toUpperCase() + pathName.slice(2).toLowerCase()
  //         : pathName.includes('video')
  //           ? ''
  //           : 'My Library'}
  //     </h1>
  //   </article>
  // )
}