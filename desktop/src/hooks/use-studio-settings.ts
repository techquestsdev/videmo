import { useZodForm } from "./use-zod-form";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { updateStudioSettingsSchema } from "@/schemas/studio-settings.chema";
import { updateStudioSettings } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";

export function useStudioSettings(
  id: string,
  screen: string | null,
  audio: string | null,
  video: string | null,
  preset: "HD" | "SD",
  plan: "PRO" | "FREE"
) {
  const [onPreset, setPreset] = useState<"HD" | "SD" | undefined>();

  const { register, watch } = useZodForm(updateStudioSettingsSchema, {
    screen: screen!,
    audio: audio!,
    video: video!,
    preset: preset!,
  });

  const { mutate, isPending } = useMutation({
    mutationKey: ["update-studio"],
    mutationFn: (data: {
      screen: string;
      id: string;
      audio: string;
      video: string;
      preset: "HD" | "SD";
    }) => updateStudioSettings(data.id, data.screen, data.audio, data.video, data.preset),
    onSuccess: (data) => {
      return toast(data.status === 200 ? "Success" : "Error", {
        description: data.message,
      });
    },
  });

  useEffect(() => {
    if (screen && audio && video) {
      window.ipcRenderer.send("media-sources", {
        screen,
        id,
        audio,
        video,
        preset,
        plan,
      });
    }
  }, [screen, audio, video]);

  useEffect(() => {
    const subscribe = watch((values) => {
      setPreset(values.preset);
      mutate({
        screen: values.screen!,
        id,
        audio: values.audio!,
        video: values.video!,
        preset: values.preset!,
      });
      window.ipcRenderer.send("media-sources", {
        screen: values.screen,
        id,
        audio: values.audio,
        video: values.video,
        preset: values.preset,
        plan,
      });
    });
    return () => subscribe.unsubscribe();
  }, [watch]);

  return {
    register,
    isPending,
    onPreset,
  };
}
