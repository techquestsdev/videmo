import FormGenerator from "@/components/global/form-generator"
import Loader from "@/components/global/loader"
import { Button } from "@/components/ui/button"
import useCreateWorkspace from "@/hooks/use-create-workspace"

export default function WorkspaceForm() {
  const { errors, isPending, onFormSubmit, register } = useCreateWorkspace()

  return (
    <form
      onSubmit={onFormSubmit}
      className="flex flex-col gap-y-3"
    >
      <FormGenerator
        register={register}
        name="name"
        label="Workspace Name"
        placeholder="Name"
        errors={errors}
        inputType="input"
        type="text"
      />
      <Button
        className="text-sm w-full mt-2 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all duration-300"
        type="submit"
        disabled={isPending}
      >
        <Loader state={isPending}>
          Create Workspace
        </Loader>
      </Button>
    </form>
  )
}