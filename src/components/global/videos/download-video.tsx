"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";

type Props = {
  source: string;
  title: string;
  className?: string;
  variant?:
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
  | null;
};

export default function DownloadVideo({ source, title, className, variant }: Props) {
  const handleDownload = async () => {
    try {
      toast("Downloading...", {
        description: "Your video download will start shortly",
      });

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${source}`
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title}.webm`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast("Success", {
        description: "Video downloaded successfully",
      });
    } catch (error) {
      toast("Error", {
        description: "Failed to download video",
      });
    }
  };

  return (
    <Button
      variant={variant}
      onClick={handleDownload}
      className={className}
    >
      <Download className="h-5 w-5" />
    </Button>
  );
}
