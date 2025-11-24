import { SignIn } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";

export default function SignInPage() {
  return (
    <SignIn
      appearance={clerkAppearance}
      path="/auth/sign-in"
      routing="path"
      signUpUrl="/auth/sign-up"
      afterSignInUrl="/dashboard"
    />
  );
}