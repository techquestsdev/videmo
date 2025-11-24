import { Spinner } from "@/components/global/loader/spinner";

export default function Loading() {
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <Spinner />
    </div>
  )
}
