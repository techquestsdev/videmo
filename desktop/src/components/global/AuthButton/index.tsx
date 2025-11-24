import { Button } from "@/components/ui/button"
import { SignedOut, SignInButton, SignUpButton } from "@clerk/clerk-react"
import { clerkAppearance } from "@/lib/clerk-appearance"

export default function AuthButton() {
  return (
    <SignedOut>
      <div className="flex flex-col gap-1 justify-center items-center py-4">
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent mb-1">
            Welcome to Videmo
          </h1>
          <p className="text-muted-foreground text-xs">
            Sign in to start recording amazing videos
          </p>
        </div>
        <div className="flex gap-2 mt-1">
          <SignInButton mode="modal">
            <Button
              variant="outline"
              size="sm"
              className="px-6 rounded-full border-2 border-border/50 hover:border-[#7320DD]/50 hover:bg-[#7320DD]/10 hover:text-[#7320DD] transition-all duration-300"
            >
              Sign In
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button
              size="sm"
              className="px-6 rounded-full bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white shadow-lg hover:shadow-[#7320DD]/30 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Sign Up
            </Button>
          </SignUpButton>
        </div>
      </div>
    </SignedOut>
  )
}
