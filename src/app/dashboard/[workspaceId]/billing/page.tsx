import { getPaymentInfo } from "@/actions/user"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Check, CreditCard, Calendar, TrendingUp, Sparkles, Crown, ArrowUpRight, AlertCircle } from "lucide-react"
import Link from "next/link"

type Props = {}

export default async function BillingPage({ }: Props) {
  const paymentInfo = await getPaymentInfo()
  const subscription = paymentInfo?.data && 'subscription' in paymentInfo.data ? paymentInfo.data.subscription : null
  const isPro = subscription?.plan === "PRO"
  const currentPlan = subscription?.plan || "FREE"

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Subscription Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Current Plan */}
        <Card className={`lg:col-span-3 border-2 ${isPro ? 'border-[#7320DD]/50 bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5' : 'border-border/50 bg-card/50'} backdrop-blur-sm animate-in fade-in slide-in-from-left-4 duration-500`}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-2xl">Current Plan</CardTitle>
                  <Badge className={`${isPro ? 'bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] text-white animate-pulse' : 'bg-muted text-muted-foreground'} transition-all`}>
                    {isPro ? (
                      <><Crown className="size-3 mr-1 animate-pulse" /> PRO</>
                    ) : (
                      'FREE'
                    )}
                  </Badge>
                </div>
                <CardDescription className="text-sm">
                  {isPro ? 'All premium features unlocked' : 'Basic features included'}
                </CardDescription>
              </div>
              {isPro && (
                <Sparkles className="size-8 text-[#7320DD] animate-pulse" />
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent animate-in fade-in zoom-in duration-500">
                ${isPro ? "99" : "0"}
              </span>
              <span className="text-muted-foreground text-lg">/month</span>
            </div>

            <div className="flex gap-3">
              {!isPro ? (
                <Button
                  className="flex-1 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all hover:scale-105 duration-300"
                >
                  <Crown className="size-4 mr-2" />
                  Upgrade to Pro
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="flex-1 border-[#7320DD]/30 hover:bg-[#7320DD]/5 hover:border-[#7320DD]/50 transition-all duration-300"
                >
                  <CreditCard className="size-4 mr-2" />
                  Manage Subscription
                </Button>
              )}
              <Button
                variant="ghost"
                className="hover:bg-[#7320DD]/5 hover:text-[#7320DD] transition-all duration-300"
                asChild
              >
                <Link href="/#pricing">
                  View Plans
                  <ArrowUpRight className="size-4 ml-2" />
                </Link>
              </Button>
            </div>

            <Separator className="bg-border/50" />

            {/* Features List */}
            <div className="space-y-3">
              <p className="font-semibold text-sm uppercase text-muted-foreground">
                {isPro ? 'Included Features' : 'What You Get'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {isPro ? (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>Unlimited videos</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>2 hours per video</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>HD quality</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>AI transcription</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>Team workspaces</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>Priority support</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>25 videos</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>5 min per video</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>Screen recording</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                        <Check className="size-3 text-[#7320DD]" />
                      </div>
                      <span>Basic analytics</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Upgrade CTA for FREE users */}
            {!isPro && (
              <div className="bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 border border-[#7320DD]/30 rounded-lg p-4 mt-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
                <div className="flex items-start gap-3">
                  <TrendingUp className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-[#7320DD]">Unlock Pro Features</p>
                    <p className="text-sm text-muted-foreground">
                      Get unlimited videos, AI transcription, team collaboration, and more.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="lg:col-span-2 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-500 delay-150">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm flex-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                  <Calendar className="size-4 text-[#7320DD]" />
                </div>
                Next Billing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent">
                {isPro ? 'Nov 21' : '—'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {isPro ? '2025' : 'No active subscription'}
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm flex-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                  <CreditCard className="size-4 text-[#7320DD]" />
                </div>
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isPro ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 border border-[#7320DD]/20">
                    <div className="w-10 h-7 bg-gradient-to-br from-[#7320DD]/30 to-[#9D5CFF]/30 rounded flex items-center justify-center">
                      <CreditCard className="size-4 text-[#7320DD]" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">•••• 4242</p>
                      <p className="text-xs text-muted-foreground">Exp 12/25</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full hover:bg-[#7320DD]/5 hover:border-[#7320DD]/30 transition-all duration-300"
                  >
                    Update Method
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 rounded-full flex items-center justify-center border border-[#7320DD]/30 mx-auto mb-2">
                    <AlertCircle className="size-6 text-[#7320DD]" />
                  </div>
                  <p className="text-sm text-muted-foreground">No payment method</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Billing History */}
      {isPro && (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 delay-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
                    <Calendar className="size-5 text-[#7320DD]" />
                  </div>
                  Billing History
                </CardTitle>
                <CardDescription className="text-sm mt-1">Recent transactions</CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-[#7320DD]/5 hover:text-[#7320DD] transition-all duration-300"
              >
                View All
                <ArrowUpRight className="size-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 border border-[#7320DD]/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#7320DD]/30 to-[#9D5CFF]/30 rounded-lg flex items-center justify-center border border-[#7320DD]/40">
                    <Check className="size-5 text-[#7320DD]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Pro Plan - Monthly</p>
                    <p className="text-xs text-muted-foreground">Oct 21, 2025</p>
                  </div>
                </div>
                <span className="font-bold text-lg bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent">$99.00</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Check className="size-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Pro Plan - Monthly</p>
                    <p className="text-xs text-muted-foreground">Sep 21, 2025</p>
                  </div>
                </div>
                <span className="font-semibold text-muted-foreground">$99.00</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Check className="size-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Pro Plan - Monthly</p>
                    <p className="text-xs text-muted-foreground">Aug 21, 2025</p>
                  </div>
                </div>
                <span className="font-semibold text-muted-foreground">$99.00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}