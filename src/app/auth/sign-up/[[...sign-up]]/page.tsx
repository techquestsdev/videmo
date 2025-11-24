import { SignUp } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";

export default function SignUpPage() {
  return (
    <SignUp
      appearance={clerkAppearance}
      path="/auth/sign-up"
      routing="path"
      signInUrl="/auth/sign-in"
      afterSignUpUrl="/dashboard"
    />
  );
}