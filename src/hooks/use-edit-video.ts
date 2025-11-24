import { editVideoInfoSchema } from "@/components/global/videos/edit/schema";
import useZodForm from "./use-zod-form";
import { useMutationData } from "./use-mutation-data";
import { editVideoInfo } from "@/actions/workspace";

export function useEditVideo(
  videoId: string,
  title: string,
  description: string
) {
  const { mutate, isPending } = useMutationData(
    ["edit-video"],
    (data: { title: string; description: string }) =>
      editVideoInfo(videoId, data.title, data.description),
    "preview-video"
  );
  const { errors, onFormSubmit, register } = useZodForm(
    editVideoInfoSchema,
    mutate,
    { title, description }
  );

  return {
    errors,
    onFormSubmit,
    register,
    isPending,
  };
}
