import { Button } from "@/components/ui/button";
import Loader from "@/components/global/loader";
import FormGenerator from "@/components/global/form-generator";
import { useEditVideo } from "@/hooks/use-edit-video";

type Props = {
  videoId: string;
  title: string;
  description: string;
};

export default function EditVideoForm({ videoId, title, description }: Props) {
  const { errors, onFormSubmit, register, isPending } = useEditVideo(
    videoId,
    title,
    description
  );

  return (
    <form
      onSubmit={onFormSubmit}
      className="flex flex-col gap-y-5"
    >
      <FormGenerator
        register={register}
        errors={errors}
        name="title"
        inputType="input"
        type="text"
        placeholder={"Video title..."}
        label="Title"
      />
      <FormGenerator
        register={register}
        errors={errors}
        name="description"
        inputType="textarea"
        type="text"
        lines={5}
        placeholder={"Video description..."}
        label="Description"
      />
      <Button>
        <Loader
          state={isPending}
          color="#000"
        >
          Update
        </Loader>
      </Button>
    </form>
  )
}
