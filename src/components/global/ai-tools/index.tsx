import { Button } from '@/components/ui/button'
import { TabsContent } from '@/components/ui/tabs'
import React from 'react'
import Loader from '../loader'
import VideoRecorderDuotone from '@/components/icons/video-recorder-duotone'
import { FileDuoToneBlack } from '@/components/icons'
import {
  Bot,
  DownloadIcon,
  FileTextIcon,
  Pencil,
  StarsIcon,
  VideoIcon,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import PaymentButton from '../payment-button'

type Props = {
  plan: 'PRO' | 'FREE'
  trial: boolean
  videoId: string
}

export default function AiTools({ plan, trial, videoId }: Props) {
  //Are they on a free plan?
  //have they already tried the AI feature?
  //if not? Try button

  // useMutationData
  //serveraction titles and description

  //TODO: setup the ai hook
  // if (plan === 'PRO') return null;
  return (
    <TabsContent value="Ai tools" className="space-y-4">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl md:text-3xl">AI Tools</CardTitle>
              <CardDescription className="mt-2">
                Taking your video to the next level with the power of AI!
              </CardDescription>
            </div>

            <div className="flex gap-2">
              {/* <Button size="sm" className="rounded-lg bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white border-0">
                <Loader
                  state={false}
                  color="#fff"
                >
                  Upgrade to Pro
                </Loader>
              </Button> */}
              <PaymentButton />
              {/* <Button
                size="sm"
                className="rounded-lg"
                variant={'secondary'}
              >
                <Loader
                  state={false}
                  color="#000"
                >
                  Pay Now
                </Loader>
              </Button> */}
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="border-[#7320DD]/30 bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
        <CardHeader>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-[#7320DD]">Videmo AI</h3>
            <StarsIcon
              className="text-[#7320DD]"
              fill="#7320DD"
              size={20}
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3 items-start">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 flex-shrink-0">
              <Pencil className="text-[#7320DD]" size={18} />
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-sm">Summary</h4>
              <p className="text-muted-foreground text-xs">
                Generate a description for your video using AI.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 flex-shrink-0">
              <FileTextIcon className="text-[#7320DD]" size={18} />
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-sm">Transcript</h4>
              <p className="text-muted-foreground text-xs">
                Generate a transcript for your video using AI.
              </p>
            </div>
          </div>
          {/* <div className="flex gap-3 items-start">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 flex-shrink-0">
              <Bot className="text-[#7320DD]" size={18} />
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-sm">AI Agent</h4>
              <p className="text-muted-foreground text-xs">
                Viewers can ask questions on your video and our AI agent will respond.
              </p>
            </div>
          </div> */}
        </CardContent>
      </Card>
    </TabsContent>
  )
}
