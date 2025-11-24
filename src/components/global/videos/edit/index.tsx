import { Button } from "@/components/ui/button";
import Modal from "../../modal";
import { Edit } from "lucide-react";
import EditVideoForm from "@/components/forms/edit-video";

type Props = {
  videoId: string;
  title: string;
  description: string;
};

export default function EditVideo({ videoId, title, description }: Props) {
  return (
    <Modal
      title="Edit video details"
      description="You can update your video details here!"
      trigger={
        <Button
          variant="outline"
          className="rounded-lg"
        >
          <Edit className="h-5 w-5" />
        </Button>
      }
    >
      <EditVideoForm
        videoId={videoId}
        title={title}
        description={description}
      />
    </ Modal>
  )
}