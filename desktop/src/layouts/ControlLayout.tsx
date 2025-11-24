// import { cn, onCloseApp } from "@/lib/utils"
// import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { UserButton } from "@clerk/clerk-react"
import { useState } from "react"
import { clerkAppearance } from "@/lib/clerk-appearance"

type Props = {
  children: React.ReactNode,
  className?: string,
}

export default function ControlLayout({ children, className }: Props) {
  const [isVisible, setIsVisible] = useState(false)

  window.ipcRenderer.on("hide-plugin", (event, payload) => {
    console.log(event)
    setIsVisible(payload.state)
  })

  return (
    <div
      className={
        cn(className, isVisible && "invisible",
          "bg-[#0a0a0a] border-2 border-[#7320DD]/30 flex px-1 flex-col rounded-3xl overflow-hidden shadow-2xl shadow-[#7320DD]/10"
        )}
    >
      <div className="flex justify-between items-center p-3 border-border/50">
        <div className="non-draggable flex items-center z-10">
          <UserButton appearance={clerkAppearance} />
        </div>
        <div className="flex-1 draggable" />
        {/* Hiding close button */}
        {/* <X
          size={18}
          className="text-muted-foreground non-draggable hover:text-[#7320DD] cursor-pointer transition-colors duration-200"
          onClick={onCloseApp}
        /> */}
      </div>
      <div className="flex-1 h-0 overflow-auto">
        {children}
      </div>
      <div className="p-3 flex w-full border-t border-[#7320DD]/20 bg-[#0a0a0a] draggable">
        <div className="flex items-center gap-x-2 group cursor-pointer transition-transform hover:scale-105">
          <div className="relative">
            <img
              src="/videmo.svg"
              alt="logo"
              className="w-8 h-8 transition-transform group-hover:rotate-12"
            />
          </div>
          <p className="text-2xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent">
            Videmo
          </p>
        </div>
      </div>
    </div>
  )
}
