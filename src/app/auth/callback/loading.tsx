import Spinner from "@/components/global/loader";

export default function AuthCallbackLoading() {
  return (
    <div className="flex h-screen w-full justify-center items-center">
      <Spinner state={true} />
    </div>
  );
}