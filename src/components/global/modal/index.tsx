import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import React from "react"

type Props = {
  trigger: React.ReactNode
  children: React.ReactNode
  title: string
  description: string
  className?: string
}

export default function Modal({ trigger, children, title, description, className }: Props) {
  return (
    <Dialog>
      <DialogTrigger className={className} asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="border-border/50 bg-card/95 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-xl bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent font-bold">
            {title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}