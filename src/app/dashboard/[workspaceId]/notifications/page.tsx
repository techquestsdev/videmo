"use client"

import { getUserNotifications } from "@/actions/user"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useQueryData } from "@/hooks/use-query-data"
import { NotificationsProps } from "@/types/index.type"
import { User, Bell, BellOff, CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

type Props = {
}
export default function NotificationsPage({ }: Props) {
  const { data: userNotifications } = useQueryData(
    ["user-notifications"],
    getUserNotifications
  )

  const { data: notifications, status } = userNotifications as NotificationsProps

  if (status !== 200) {
    return (
      <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 flex items-center justify-center border border-[#7320DD]/30 mb-4">
              <BellOff className="size-8 text-[#7320DD]" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Notifications</h3>
            <p className="text-muted-foreground text-center max-w-sm">
              You're all caught up! Check back later for new updates.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                  <Bell className="size-5 text-[#7320DD]" />
                </div>
                All Notifications
              </CardTitle>
              <CardDescription className="text-sm mt-1">
                {notifications?.notifications.length || 0} notification{notifications?.notifications.length !== 1 ? 's' : ''}
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-[#7320DD]/5 hover:text-[#7320DD] transition-all duration-300"
            >
              <CheckCheck className="size-4 mr-2" />
              Mark all read
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications?.notifications.map((notification, index) => (
              <div
                key={notification.id}
                className="flex gap-4 items-start p-4 rounded-lg border border-border/50 bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 hover:border-[#7320DD]/30 transition-all duration-300 animate-in fade-in slide-in-from-left-4"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Avatar className="size-10 border-2 border-[#7320DD]/30">
                  <AvatarFallback className="bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                    <User className="size-5 text-[#7320DD]" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <p className="text-sm leading-relaxed">
                    {notification.content}
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      New
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Just now
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}