import { Button } from "@/components/ui/button";
import { Code } from "lucide-react";
import { toast } from "sonner";

type Props = {
  description: string;
  id: string;
  source: string;
  title: string;
};

export default function RichLink({ description, id, source, title }: Props) {
  const copyRichText = () => {
    const originalTitle = title;
    const thumbnail = `<a style="display: flex; flex-direction: column; gap: 10px" href="${process.env.NEXT_PUBLIC_HOST_URL}/preview/${id}">
    <h3 style="text-decoration: none; color: black; margin: 0;">${originalTitle}</h3>
    <p style="text-decoration: none; color: black; margin: 0;">${description}</p>
    <video
        width="320"
        style="display: block"
        >
            <source
                type="video/webm"
                src="${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${source}"
            />
        </video>
    </a>`
    const blobThumbnail = new Blob([thumbnail], { type: "text/html" });
    const blobTitle = new Blob([originalTitle], { type: "text/plain" });
    const data = [
      new ClipboardItem({
        [blobTitle.type]: blobTitle,
        [blobThumbnail.type]: blobThumbnail,
      }),
    ];

    navigator.clipboard.write(data).then(() => {
      return toast("Embedded Link Copied", {
        description: "Successfully copied the embedded link",
      });
    });
  }

  return (
    <Button
      variant="outline"
      onClick={copyRichText}
      className="rounded-lg gap-2"
    >
      <Code className="h-5 w-5" />
      <span className="hidden sm:inline">Embed</span>
    </Button>
  );
}
