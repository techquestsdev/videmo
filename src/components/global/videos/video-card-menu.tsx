import { Move } from "lucide-react";
import Modal from "../modal";
import ChangeVideoLocation from "@/components/forms/change-video-location";

type Props = {
  videoId: string;
  currentWorkspace?: string;
  currentFolder?: string;
  currentFolderName?: string;
}

export default function CardMenu({
  videoId,
  currentWorkspace,
  currentFolder,
  currentFolderName,
}: Props
) {
  return (
    <Modal
      className="flex items-center cursor-pointer gap-x-2"
      title="Move to new Workspace/Folder"
      description="You can move this video to a new workspace or folder!"
      trigger={
        <Move
          size={20}
          fill="#4f4f4f"
          className="text-[#4f4f4f]"
        />
      }
    >
      <ChangeVideoLocation
        videoId={videoId}
        currentFolder={currentFolder}
        currentWorkspace={currentWorkspace}
        currentFolderName={currentFolderName}
      />
    </Modal>
  )
}