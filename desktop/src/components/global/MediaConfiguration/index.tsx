import { SourceDeviceStateProps } from "@/hooks/use-media-resources"
import { useStudioSettings } from "@/hooks/use-studio-settings"
import Loader from "../Loader/index.tsx"
import { Webcam, Mic, Monitor, Settings2 } from "lucide-react"

type Props = {
  state: SourceDeviceStateProps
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
}

export default function MediaConfiguration({ state, user }: Props) {
  const activeScreen = state.displays?.find((screen) => screen.id === user?.studio?.screen)

  const activeAudio = state.audioInputs?.find((device) => device.deviceId === user?.studio?.mic)

  const activeVideo = state.videoInputs?.find((device) => device.deviceId === user?.studio?.camera)

  const { isPending, onPreset, register } = useStudioSettings(
    user!.id,
    user?.studio?.screen || state.displays?.[0].id!,
    user?.studio?.mic || state.audioInputs?.[0].deviceId!,
    user?.studio?.camera || state.videoInputs?.[0].deviceId!,
    user?.studio?.preset!,
    user?.subscription?.plan!,
  )

  // 12:44:36
  // setup Paypal
  // to make main app work and this communicate with it

  return (
    <form className="flex h-full relative w-full flex-col gap-y-3 px-2">
      {isPending && (
        <div className="fixed z-50 w-full top-0 left-0 right-0 bottom-0 rounded-2xl h-full bg-black/90 backdrop-blur-xl flex justify-center items-center">
          <Loader />
        </div>
      )}
      <div className="flex gap-x-3 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="p-2 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border-2 border-[#7320DD]/30 shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
          <Monitor
            className="text-[#7320DD]"
            size={20}
          />
        </div>
        <select
          {...register("screen")}
          className="outline-none cursor-pointer px-3 py-2 rounded-lg border-2 text-white text-sm border-[#7320DD]/30 hover:border-[#7320DD]/60 focus:border-[#7320DD] focus:shadow-lg focus:shadow-[#7320DD]/30 bg-[#1a1a1a]/80 backdrop-blur-sm w-full transition-all duration-200 font-medium"
        >
          {state.displays?.map((display, key) => (
            <option
              selected={activeScreen && activeScreen.id === display.id}
              value={display.id}
              className="bg-[#0a0a0a] cursor-pointer"
              key={key}
            >
              {display.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-x-3 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        <div className="p-2 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border-2 border-[#7320DD]/30 shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
          <Mic
            className="text-[#7320DD]"
            size={20}
          />
        </div>
        <select
          {...register("audio")}
          className="outline-none cursor-pointer px-3 py-2 rounded-lg border-2 text-white text-sm border-[#7320DD]/30 hover:border-[#7320DD]/60 focus:border-[#7320DD] focus:shadow-lg focus:shadow-[#7320DD]/30 bg-[#1a1a1a]/80 backdrop-blur-sm w-full transition-all duration-200 font-medium"
        >
          {state.audioInputs?.map((audio, key) => (
            <option
              selected={activeAudio && activeAudio.deviceId === audio.deviceId}
              value={audio.deviceId}
              className="bg-[#0a0a0a] cursor-pointer"
              key={key}
            >
              {audio.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-x-3 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
        <div className="p-2 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border-2 border-[#7320DD]/30 shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
          <Webcam
            className="text-[#7320DD]"
            size={20}
          />
        </div>
        <select
          {...register("video")}
          className="outline-none cursor-pointer px-3 py-2 rounded-lg border-2 text-white text-sm border-[#7320DD]/30 hover:border-[#7320DD]/60 focus:border-[#7320DD] focus:shadow-lg focus:shadow-[#7320DD]/30 bg-[#1a1a1a]/80 backdrop-blur-sm w-full transition-all duration-200 font-medium"
          onChange={(e) => {
            console.log(e)
            const id = e.target.value
            console.log(id)
            window.ipcRenderer.send("set-camera", id)
          }}
        >
          {state.videoInputs?.map((video, key) => (
            <option
              selected={activeVideo && activeVideo.deviceId === video.deviceId}
              value={video.deviceId}
              className="bg-[#0a0a0a] cursor-pointer"
              key={key}
            >
              {video.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-x-3 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
        <div className="p-2 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border-2 border-[#7320DD]/30 shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
          <Settings2
            className="text-[#7320DD]"
            size={20}
          />
        </div>
        <select
          {...register("preset")}
          className="outline-none cursor-pointer px-3 py-2 rounded-lg border-2 text-white text-sm border-[#7320DD]/30 hover:border-[#7320DD]/60 focus:border-[#7320DD] focus:shadow-lg focus:shadow-[#7320DD]/30 bg-[#1a1a1a]/80 backdrop-blur-sm w-full transition-all duration-200 font-medium"
        >
          <option
            disabled={user?.subscription?.plan === "FREE"}
            value={"HD"}
            selected={onPreset === "HD" || user?.studio?.preset === "HD"}
            className="bg-[#0a0a0a] cursor-pointer"
          >
            1080p{" "}
            {user?.subscription?.plan === "FREE" && "(⭐ Upgrade to PRO)"}
          </option>
          <option
            value={"SD"}
            selected={onPreset === "SD" || user?.studio?.preset === "SD"}
            className="bg-[#0a0a0a] cursor-pointer"
          >
            720p
          </option>
        </select>
      </div>
    </form>
  )
}
