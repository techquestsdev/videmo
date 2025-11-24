import { z } from "zod";

export const updateStudioSettingsSchema = z.object({
  screen: z.string(),
  audio: z.string(),
  video: z.string(),
  preset: z.enum(["HD", "SD"]),
});
