/**
 * Convert SRT subtitle format to WebVTT format
 * WebVTT is the standard format for HTML5 video captions
 */
export function srtToVtt(srt: string): string {
  if (!srt) return "";

  // WebVTT header
  let vtt = "WEBVTT\n\n";

  // Convert SRT timestamp format (00:00:00,000) to VTT format (00:00:00.000)
  // Replace commas with periods
  const vttContent = srt.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");

  vtt += vttContent;

  return vtt;
}

/**
 * Create a Blob URL for VTT captions
 */
export function createVttBlobUrl(srt: string): string | null {
  if (!srt) return null;

  const vtt = srtToVtt(srt);
  const blob = new Blob([vtt], { type: "text/vtt" });
  return URL.createObjectURL(blob);
}
