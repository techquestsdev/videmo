import { TabsContent } from "@/components/ui/tabs";
import { FileText, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Props = {
  transcript: string;
};

export default function VideoTranscript({ transcript }: Props) {
  const handleCopy = async () => {
    await navigator.clipboard.writeText(transcript);
    toast("Copied", {
      description: "Transcript successfully copied to clipboard",
    });
  };


  if (!transcript) {
    return (
      <TabsContent
        value="Transcript"
        className="rounded-xl flex flex-col gap-y-6"
      >
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground text-sm">
            No transcript available for this video
          </p>
          <p className="text-muted-foreground/70 text-xs mt-2">
            Transcription is available for PRO users
          </p>
        </div>
      </TabsContent>
    );
  }

  return (
    <TabsContent
      value="Transcript"
      className="rounded-xl flex flex-col gap-y-4"
    >

      <div className="bg-muted/30 rounded-lg p-4 max-h-[500px] overflow-y-auto">
        <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
          {transcript}
        </p>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span>{transcript.split(/\s+/).length} words</span>
          <span>•</span>
          <span>{transcript.length} characters</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8 gap-2"
          title="Copy transcript"
        >
          <Copy className="h-4 w-4" />
          <span className="text-xs">Copy</span>
        </Button>
      </div>
    </TabsContent>
  );
}