import { useEffect, useRef, useState } from "react"

export default function Webcam() {
  const camElement = useRef<HTMLVideoElement | null>(null)
  const [deviceId, setDeviceId] = useState<string | undefined>()

  // Setup IPC listener once
  useEffect(() => {
    const handler = (_: any, id: string) => {
      setDeviceId(id)
    }
    window.ipcRenderer.on("update-camera", handler)

    //return () => {
    //  window.ipcRenderer.removeAllListeners("update-camera", handler)
    //}
  }, [])

  // Restart stream when deviceId changes
  useEffect(() => {
    if (!camElement.current) return

    // stop previous stream always
    if (camElement.current.srcObject) {
      const tracks = (camElement.current.srcObject as MediaStream).getTracks()
      tracks.forEach(track => track.stop())
      camElement.current.srcObject = null
    }

    if (!deviceId || deviceId === "none") {
      return
    }

    const streamWebcam = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: deviceId } },
          audio: false,
        })
        if (camElement.current) {
          camElement.current.srcObject = stream
          await camElement.current.play()
        }
      } catch (err) {
        console.error("Error accessing camera:", err)
      }
    }

    streamWebcam()
  }, [deviceId])

  // Hide when none
  if (!deviceId || deviceId === "none") {
    return null
  }

  return (
    <video
      className="h-screen draggable object-cover rounded-full aspect-video border-2 relative border-[#7320DD]/50 hover:border-[#7320DD]/70 transition-all duration-300"
      ref={camElement}
      autoPlay
      playsInline
      muted
    />
  )
}
