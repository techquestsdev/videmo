'use client'
import { enableFirstView, getFirstView } from '@/actions/user'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Settings, Eye, Video, Bell, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

const SettingsPage = () => {
  const [firstView, setFirstView] = useState<undefined | boolean>(undefined)

  useEffect(() => {
    if (firstView !== undefined) return
    const fetchData = async () => {
      const response = await getFirstView()
      if (response.status === 200) setFirstView(response?.data)
    }
    fetchData()
  }, [firstView])

  const switchState = async (checked: boolean) => {
    const view = await enableFirstView(checked)
    if (view) {
      toast(view.status === 200 ? 'Success' : 'Failed', {
        description: view.data,
      })
    }
  }

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Video Settings */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-left-4 duration-500">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
              <Video className="size-5 text-[#7320DD]" />
            </div>
            Video Settings
          </CardTitle>
          <CardDescription className="text-sm mt-1">
            Manage your video sharing preferences and notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* First View Setting */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Eye className="size-4 text-[#7320DD]" />
                  <Label htmlFor="first-view" className="text-base font-semibold cursor-pointer">
                    Enable First View Notifications
                  </Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Get notified when someone watches your video for the first time. Perfect for tracking client engagement and outreach effectiveness.
                </p>
              </div>
              <Switch
                id="first-view"
                onCheckedChange={switchState}
                disabled={firstView === undefined}
                checked={firstView}
                onClick={() => setFirstView(!firstView)}
                className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#7320DD] data-[state=checked]:to-[#9D5CFF]"
              />
            </div>

            {firstView && (
              <div className="bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 border border-[#7320DD]/30 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-500">
                <div className="flex items-start gap-3">
                  <Sparkles className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-[#7320DD] text-sm">Feature Enabled</p>
                    <p className="text-sm text-muted-foreground">
                      You'll receive notifications when someone views your videos for the first time. Check your notifications panel for updates.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Separator className="bg-border/50" />

          {/* Additional Settings */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 opacity-50">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Bell className="size-4 text-muted-foreground" />
                  <Label className="text-base font-semibold">
                    Email Notifications
                  </Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Receive email updates about your video activity and engagement.
                </p>
              </div>
              <Switch disabled />
            </div>
          </div>

          <Separator className="bg-border/50" />

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 opacity-50">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Settings className="size-4 text-muted-foreground" />
                  <Label className="text-base font-semibold">
                    Auto-save Recordings
                  </Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Automatically save your recordings to the workspace.
                </p>
              </div>
              <Switch disabled />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default SettingsPage