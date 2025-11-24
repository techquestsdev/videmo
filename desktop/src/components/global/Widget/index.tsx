import { ClerkLoading, SignedIn, useUser } from "@clerk/clerk-react"
import Loader from "../Loader/index.tsx"
import { useEffect, useState } from "react"
import { fetchUserProfile } from "@/lib/utils.ts"
import MediaConfiguration from "../MediaConfiguration/index.tsx"
import { useMediaResources } from "@/hooks/use-media-resources"

export default function Widget() {
  const [profile, setProfile] = useState<{
    status: number
    user:
    | ({
      subscription: {
        plan: 'PRO' | 'FREE'
      } | null
      studio: {
        id: string
        screen: string | null
        mic: string | null
        camera: string | null
        preset: 'HD' | 'SD'
        userId: string | null
      } | null
    } & {
      id: string
      email: string
      firstName: string | null
      lastName: string | null
      createdAt: Date
      clerkId: string
    })
    | null
  } | null>(null)

  const [loading, setLoading] = useState(true) // Track if media resources are loading

  const { user } = useUser()
  const { state, fetchMediaResources } = useMediaResources()

  useEffect(() => {
    if (user && user.id) {
      fetchUserProfile(user.id).then((p) => {
        setProfile(p)
      })
    }
  }, [user])

  useEffect(() => {
    if (profile?.user) {
      setLoading(true) // Set loading before fetching resources
      fetchMediaResources()
        .then(() => setLoading(false)) // Mark as loaded when done
        .catch((err) => {
          console.error("Failed to fetch media resources:", err)
          setLoading(false) // Prevent infinite loading on failure
        })
    }
  }, [profile?.user])

  return (
    <div className="p-3">
      <ClerkLoading>
        <div className="w-full h-full flex justify-center items-center">
          <Loader />
        </div>
      </ClerkLoading>
      <SignedIn>
        {profile?.user ? (
          loading ? ( // Show loader while fetching media resources
            <div className="w-full h-full flex justify-center items-center">
              <Loader />
            </div>
          ) : (
            <div className="animate-in fade-in duration-500">
              <div className="mb-4 text-center">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent mb-1">
                  Studio Settings
                </h2>
                <p className="text-xs text-muted-foreground">
                  Configure your recording devices and quality
                </p>
              </div>
              <MediaConfiguration state={state} user={profile.user} />
            </div>
          )
        ) : (
          <div className="w-full h-full flex justify-center items-center">
            <Loader />
          </div>
        )}
        {/* {profile ? (
          <MediaConfiguration
            state={state}
            user={profile?.user}
          />
        ) : (
          <div className="w-full h-full flex justify-center items-center">
            <Loader color="#fff" />
          </div>
        )} */}
      </SignedIn>
    </div>
  )
}
