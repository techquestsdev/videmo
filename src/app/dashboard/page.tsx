import { onAuthenticateUser } from "@/actions/user";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const auth = await onAuthenticateUser();
  if (auth.status === 200 || auth.status === 201) {
    return redirect(`/dashboard/${auth.data?.workspace[0].id}`);
  }

  if (auth.status === 400 || auth.status === 404 || auth.status === 500) {
    return redirect("/auth/sign-in");
  }

  return (
    <main>
      Dashboard
    </main>
  );
}