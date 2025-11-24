import { SelectSources, StartRecording, StopRecording, PauseRecording, ResumeRecording } from "@/lib/recorder"
import { cn, videoRecordingTime } from "@/lib/utils"
// import { cn, videoRecordingTime, resizeWindow } from "@/lib/utils"
import { Cast, Pause, Square, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function StudioTray() {
  const initialTime = new Date()

  const [preview, setPreview] = useState(false)
  const [onTimer, setOnTimer] = useState<string>("00:00:00")
  const [count, setCount] = useState(0)

  const [recording, setRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [onSources, setOnSources] = useState<
    | {
      screen: string
      id: string
      audio: string
      video: string
      preset: "HD" | "SD"
      plan: "PRO" | "FREE"
    }
    | undefined
  >(undefined)

  const clearTime = () => {
    setOnTimer("00:00:00")
    setCount(0)
  }

  window.ipcRenderer.on("profile-received", (_, payload) => {
    setOnSources(payload)
  })

  const videoElem = useRef<HTMLVideoElement | null>(null)

  // not needed - redundant
  // useEffect(() => {
  //   resizeWindow(preview)
  //   return () => resizeWindow(preview)
  // }, [preview])

  useEffect(() => {
    if (onSources && onSources.screen) SelectSources(onSources, videoElem)
    return () => {
      SelectSources(onSources!, videoElem)
    }
  }, [onSources, preview])

  useEffect(() => {
    if (!recording || isPaused)
      return

    const recordTimeInterval = setInterval(() => {
      const time = count + (new Date().getTime() - initialTime.getTime())
      setCount(time)

      const recordingTime = videoRecordingTime(time)
      if (onSources?.plan == "FREE" && recordingTime.minute == "05") {
        setRecording(false)
        setIsPaused(false)
        clearTime()
        StopRecording()
      }
      setOnTimer(recordingTime.length)
      if (time <= 0) {
        setOnTimer("00:00:00")
        clearInterval(recordTimeInterval)
      }
    }, 1)
    return () => clearInterval(recordTimeInterval)
  }, [recording, isPaused])

  return !onSources
    ? (<></>)
    : (
      < div className="flex flex-col justify-end gap-y-3 h-screen" >
        {preview && (
          <video
            autoPlay
            ref={videoElem}
            className="w-5/12 self-end border-2 border-[#7320DD]/50 rounded-lg"
          />
        )
        }
        <div className="rounded-full flex items-center h-14 w-full border-2 bg-[#0a0a0a]/90 backdrop-blur-xl draggable border-[#7320DD]/30 px-8">
          <div className="flex items-center justify-between w-full">
            <div
              {...(onSources && {
                onClick: () => {
                  setRecording(true)
                  StartRecording(onSources)
                },
              })}
              className={cn(
                "non-draggable flex items-center justify-center gap-2 cursor-pointer relative transition-all duration-300",
                recording
                  ? "bg-gradient-to-br from-red-500 to-red-600 rounded-full px-3 py-1.5 hover:scale-105 w-[100px]"
                  : "bg-gradient-to-br from-red-500 to-red-600 w-6 h-6 rounded-full hover:scale-110"
              )}
            >
              {recording && (
                <>
                  <div className="w-2 h-2 rounded-full bg-red-700 animate-pulse" />
                  <span className="text-white font-mono text-xs font-semibold">
                    {onTimer}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-8">
              {recording ? (
                <>
                  {isPaused ? (
                    <Play
                      className="non-draggable cursor-pointer hover:scale-110 transform transition duration-200 hover:text-[#7320DD]"
                      size={24}
                      fill="white"
                      stroke="white"
                      onClick={() => {
                        setIsPaused(false)
                        ResumeRecording()
                      }}
                    />
                  ) : (
                    <Pause
                      className="non-draggable cursor-pointer hover:scale-110 transform transition duration-200 hover:text-[#7320DD]"
                      size={24}
                      fill="white"
                      stroke="white"
                      onClick={() => {
                        setIsPaused(true)
                        PauseRecording()
                      }}
                    />
                  )}
                  <Square
                    className="non-draggable cursor-pointer hover:scale-110 transform transition duration-200 hover:text-red-500"
                    size={24}
                    fill="white"
                    stroke="white"
                    onClick={() => {
                      setRecording(false)
                      setIsPaused(false)
                      clearTime()
                      StopRecording()
                    }}
                  />
                </>
              ) : (
                <>
                  <Pause
                    className="non-draggable cursor-pointer opacity-50 cursor-not-allowed"
                    size={24}
                    fill="white"
                    stroke="white"
                  />
                  <Square
                    className="non-draggable cursor-pointer opacity-50 cursor-not-allowed"
                    size={24}
                    fill="white"
                    stroke="white"
                  />
                </>
              )}
              <Cast
                className="non-draggable cursor-pointer opacity-70 hover:opacity-100 hover:text-[#7320DD] transition-all duration-200"
                size={24}
                fill="white"
                stroke="white"
                onClick={() => setPreview((prev: boolean) => !prev)}
              />
            </div>
          </div>
        </div>
      </div >
    )
}
