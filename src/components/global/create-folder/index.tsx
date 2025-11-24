"use client";

import FolderPlusDuotine from "@/components/icons/folder-plus-duotone";
import { Button } from "@/components/ui/button";
import { useCreateFolder } from "@/hooks/use-create-folder";

type Props = {
  workspaceId: string;
};

export default function CreateFolder({ workspaceId }: Props) {
  //TODO: Implement create folder
  const { onCreateNewFolder } = useCreateFolder(workspaceId)

  return (
    <Button
      className="bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white flex items-center gap-2 py-6 px-4 rounded-xl shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all duration-300 hover:scale-105"
      onClick={onCreateNewFolder}
    >
      <FolderPlusDuotine />
      Create a Folder
    </Button>
  )
}