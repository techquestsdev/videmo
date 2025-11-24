import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import {
  Play,
  Video,
  Share2,
  Users,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Zap,
  MessageSquare,
  BarChart3,
  Check,
  Mail,
  Send,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Github,
} from "lucide-react";
import { FooterNav } from "./_components/footer-nav";

export default function Home() {
  return (
    <main className="flex flex-col relative">
      {/* Global Background Pattern */}
      <div className="fixed inset-0 -z-50 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Global Animated Background Orbs - More Varied */}
      <div className="fixed inset-0 -z-40 overflow-hidden">
        {/* Top left - larger, more intense */}
        <div className="absolute top-20 left-1/4 w-[700px] h-[700px] bg-[#7320DD]/8 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        {/* Bottom right - medium */}
        <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] bg-[#9D5CFF]/6 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
        {/* Center - subtle accent */}
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-[#8540E8]/4 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }} />
        {/* Top right - additional variety */}
        <div className="absolute top-1/3 right-1/3 w-[350px] h-[350px] bg-[#FF6B9D]/3 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '15s', animationDelay: '1s' }} />
        {/* Bottom left - complementary color */}
        <div className="absolute bottom-1/3 left-1/3 w-[450px] h-[450px] bg-[#00D4FF]/3 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '14s', animationDelay: '3s' }} />
      </div>

      {/* Hero Section */}
      <section id="hero" className="relative flex flex-col items-center justify-center text-center py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background/50 -z-10" />

        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge className="mb-8 bg-gradient-to-r from-[#7320DD]/10 to-[#9D5CFF]/10 text-[#7320DD] hover:from-[#7320DD]/20 hover:to-[#9D5CFF]/20 border-[#7320DD]/20 backdrop-blur-sm transition-all">
            <Sparkles className="size-4 mr-2 animate-pulse" />
            The new way to communicate
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 max-w-6xl leading-[1.1] tracking-tight">
            Video messaging for{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7320DD] via-[#8540E8] to-[#9D5CFF] animate-gradient">
                async collaboration
              </span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-gradient-to-r from-[#7320DD]/20 to-[#9D5CFF]/20 -rotate-1 -z-10" />
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
            Record your screen and camera to create instant video messages.
            Perfect for remote teams, presentations, and async communication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Link href="/auth/sign-up">
              <Button size="lg" className="text-lg  text-white font-semiboldpx-8 py-6 bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90 shadow-lg shadow-[#7320DD]/25 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all hover:scale-105">
                Get started for free
                <ArrowRight className="ml-2 size-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 hover:border-[#7320DD]/50 hover:bg-[#7320DD]/5 transition-all hover:scale-105">
                <Play className="mr-2 size-5" />
                Watch demo
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mb-16 text-sm text-muted-foreground animate-in fade-in duration-1000 delay-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#7320DD]" />
              <span>Free forever</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#7320DD]" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#7320DD]" />
              <span>500K+ happy users</span>
            </div>
          </div>

          {/* Hero Video Preview */}
          <div className="w-full max-w-6xl mt-8 rounded-3xl overflow-hidden border-2 border-border/50 shadow-2xl bg-card animate-in fade-in zoom-in-95 duration-1000 delay-700 hover:border-[#7320DD]/30 hover:shadow-[#7320DD]/10 transition-all">
            <div className="aspect-video bg-gradient-to-br from-muted via-muted/80 to-muted/50 flex items-center justify-center relative group">
              {/* Decorative grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

              <div className="text-center relative z-10">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center group-hover:scale-110 transition-transform border-2 border-[#7320DD]/20 backdrop-blur-sm">
                  <Play className="size-12 text-[#7320DD] group-hover:scale-110 transition-transform" fill="currentColor" />
                </div>
                <p className="text-muted-foreground font-medium">See Videmo in action</p>
                <p className="text-sm text-muted-foreground/60 mt-1">Watch our 2-minute demo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-4 scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background/50 -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Everything you need to communicate better
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Powerful features that make video communication seamless and effective
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/10 hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Video className="size-7 text-[#7320DD]" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#7320DD] transition-colors">Screen & Camera</h3>
              <p className="text-muted-foreground leading-relaxed">
                Capture your screen and camera with one click. Perfect for tutorials,
                demos, and presentations.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/10 hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Share2 className="size-7 text-[#7320DD]" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#7320DD] transition-colors">Instant Sharing</h3>
              <p className="text-muted-foreground leading-relaxed">
                Share videos instantly with a link in seconds. No downloads required.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/10 hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="size-7 text-[#7320DD]" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#7320DD] transition-colors">Team Workspaces</h3>
              <p className="text-muted-foreground leading-relaxed">
                Organize videos in shared workspaces. Collaborate with your team
                and keep everything in one place.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/10 hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageSquare className="size-7 text-[#7320DD]" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#7320DD] transition-colors">Comments & Reactions</h3>
              <p className="text-muted-foreground leading-relaxed">
                Engage with video content through comments and reactions.
                Keep conversations contextual and organized.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/10 hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="size-7 text-[#7320DD]" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#7320DD] transition-colors">Analytics</h3>
              <p className="text-muted-foreground leading-relaxed">
                Track video views, engagement, and insights.
                Understand how your content performs.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/10 hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-8 duration-700 delay-600">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="size-7 text-[#7320DD]" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#7320DD] transition-colors">AI-Powered</h3>
              <p className="text-muted-foreground leading-relaxed">
                Automatic transcriptions, summaries, and smart editing.
                Let AI handle the tedious work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="relative py-32 px-4 scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-muted/10 to-background/50 -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built for modern teams
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From engineering to sales, everyone uses video to work better
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="group flex gap-6 p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-[#7320DD] transition-colors">Engineering Teams</h3>
                <p className="text-muted-foreground mb-4">
                  Code reviews, bug reports, and technical demos made easy.
                  Show instead of tell with screen recordings.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Technical documentation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Bug reproduction videos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Feature walkthroughs</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="group flex gap-6 p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-[#7320DD] transition-colors">Sales & Support</h3>
                <p className="text-muted-foreground mb-4">
                  Personalized video messages that convert. Build stronger
                  relationships with prospects and customers.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Product demos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Customer onboarding</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Support tutorials</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="group flex gap-6 p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-[#7320DD] transition-colors">Product & Design</h3>
                <p className="text-muted-foreground mb-4">
                  Share design feedback, user research, and product updates.
                  Keep everyone aligned on the vision.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Design reviews</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>User testing sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Product announcements</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="group flex gap-6 p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#7320DD]/20 group-hover:scale-110 transition-transform">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-[#7320DD] transition-colors">Education & Training</h3>
                <p className="text-muted-foreground mb-4">
                  Create engaging learning content. Record lessons, tutorials,
                  and training materials that students can watch anytime.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Online courses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Employee training</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD]" />
                    <span>Knowledge base videos</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background/50 -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="text-6xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform">10M+</div>
              <p className="text-xl text-muted-foreground">Videos created</p>
            </div>
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="text-6xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform">500K+</div>
              <p className="text-xl text-muted-foreground">Active users</p>
            </div>
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="text-6xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform">99%</div>
              <p className="text-xl text-muted-foreground">Customer satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-32 px-4 scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-muted/10 to-background/50 -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that's right for you. Start free, upgrade when you need more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Basic Plan */}
            <div className="group rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 p-8 flex flex-col hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#7320DD] transition-colors">Basic</h3>
                <p className="text-muted-foreground">Perfect for getting started</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">$0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </div>

              <Link href="/auth/sign-up" className="mb-8">
                <Button variant="outline" size="lg" className="w-full">
                  Get started for free
                </Button>
              </Link>

              <div className="space-y-4 flex-grow">
                <p className="font-semibold text-sm uppercase text-muted-foreground">
                  What's included:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Up to 25 videos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>5 minutes per video</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Screen & camera recording</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Basic analytics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Email support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="group rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-2 border-[#7320DD]/50 p-8 flex flex-col relative shadow-xl shadow-[#7320DD]/10 hover:shadow-2xl hover:shadow-[#7320DD]/20 transition-all scale-105 hover:scale-[1.07]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] text-white hover:from-[#7320DD] hover:to-[#9D5CFF] shadow-lg shadow-[#7320DD]/30">
                  Most Popular
                </Badge>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 text-[#7320DD]">Pro</h3>
                <p className="text-muted-foreground">For professionals and teams</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">$99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </div>

              <Link href="/auth/sign-up" className="mb-8">
                <Button size="lg" className="w-full text-white font-semibold bg-[#7320DD] hover:bg-[#7320DD]/90">
                  Start 14-day free trial
                </Button>
              </Link>

              <div className="space-y-4 flex-grow">
                <p className="font-semibold text-sm uppercase text-muted-foreground">
                  Everything in Basic, plus:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span><strong>Unlimited videos</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Up to 2 hours per video</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>HD recording quality</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span className="flex items-center gap-2">Advanced analytics & insights</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span className="flex items-center gap-2">AI transcriptions & summaries</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Team workspaces</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span className="flex items-center gap-2">Custom branding <span className="text-yellow-600 font-semibold text-xs">[WIP]</span></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span className="flex items-center gap-2">Priority support <span className="text-yellow-600 font-semibold text-xs">[WIP]</span></span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="group rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 p-8 flex flex-col hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#7320DD] transition-colors">Enterprise</h3>
                <p className="text-muted-foreground">For large organizations</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">Custom</span>
                </div>
                {/* <p className="text-sm text-muted-foreground mt-2">Tailored to your needs</p> */}
              </div>

              <Link href="mailto:sales@techquests.dev" className="mb-8">
                <Button variant="outline" size="lg" className="w-full">
                  <Mail className="mr-2 size-5" />
                  Contact sales
                </Button>
              </Link>

              <div className="space-y-4 flex-grow">
                <p className="font-semibold text-sm uppercase text-muted-foreground">
                  Everything in Pro, plus:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Unlimited team members</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Advanced security & compliance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>SSO & SAML integration <span className="text-yellow-600 font-semibold text-xs">[WIP]</span></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Custom integrations & API</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>SLA guarantee</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Onboarding & training</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>24/7 premium support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pricing FAQ */}
          <div className="mt-16 text-center max-w-3xl mx-auto">
            <p className="text-muted-foreground">
              All plans include a 14-day money-back guarantee. No questions asked.
            </p>
            <p className="text-muted-foreground mt-2">
              Need help choosing? <Link href="mailto:videmo@techquests.dev" className="text-[#7320DD] hover:underline">Contact our team</Link>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background/50 -z-10" />

        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#7320DD] via-[#8540E8] to-[#9D5CFF] rounded-3xl p-12 md:p-16 text-center text-white overflow-hidden shadow-2xl shadow-[#7320DD]/20 animate-in fade-in zoom-in-95 duration-700">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
                <Sparkles className="size-3.5 mr-1.5" />
                Start your free trial
              </Badge>

              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Ready to get started?
              </h2>
              <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-2xl mx-auto leading-relaxed">
                Join thousands of teams already using Videmo to communicate better.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link href="/auth/sign-up">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="text-lg px-10 py-7 hover:scale-105 transition-transform shadow-xl"
                  >
                    Start for free
                    <ArrowRight className="ml-2 size-5" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-10 py-7 bg-transparent border-2 border-white text-white hover:bg-white/15 hover:scale-105 transition-all"
                  >
                    <Clock className="mr-2 size-5" />
                    Schedule demo
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm opacity-90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4" />
                  <span>Free forever plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4 scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-muted/10 to-background/50 -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get in touch
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="order-2 lg:order-1">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                      First name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full px-4 py-3 rounded-lg border border-border/50 bg-background focus:outline-none focus:ring-2 focus:ring-[#7320DD] focus:border-[#7320DD]/50 transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                      Last name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full px-4 py-3 rounded-lg border border-border/50 bg-background focus:outline-none focus:ring-2 focus:ring-[#7320DD] focus:border-[#7320DD]/50 transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-background focus:outline-none focus:ring-2 focus:ring-[#7320DD] focus:border-[#7320DD]/50 transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company (optional)
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-background focus:outline-none focus:ring-2 focus:ring-[#7320DD] focus:border-[#7320DD]/50 transition-all"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border/50 bg-background focus:outline-none focus:ring-2 focus:ring-[#7320DD] focus:border-[#7320DD]/50 transition-all resize-none"
                    placeholder="Tell us about your project or question..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full text-white font-semibold bg-[#7320DD] hover:bg-[#7320DD]/90">
                  <Send className="mr-2 size-5" />
                  Send message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">
                  Let's work together
                </h3>
                <p className="text-muted-foreground mb-8">
                  Whether you're looking to transform your team's communication or have questions about our platform, we're here to help.
                </p>
              </div>

              <div className="space-y-6">
                {/* Email */}
                <div className="group flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="size-6 text-[#7320DD]" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 group-hover:text-[#7320DD] transition-colors">Email us</h4>
                    <p className="text-muted-foreground text-sm">Our team is here to help</p>
                    <a
                      href="mailto:videmo@techquests.dev"
                      className="text-[#7320DD] hover:underline mt-1 inline-block text-sm"
                    >
                      videmo@techquests.dev
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="group flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="size-6 text-[#7320DD]" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 group-hover:text-[#7320DD] transition-colors">Call us</h4>
                    <p className="text-muted-foreground text-sm">Mon-Fri from 8am to 6pm</p>
                    <a
                      href="tel:+15551234567"
                      className="text-[#7320DD] hover:underline mt-1 inline-block text-sm"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                {/* Office */}
                <div className="group flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50 hover:border-[#7320DD]/30 hover:shadow-lg hover:shadow-[#7320DD]/5 transition-all">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="size-6 text-[#7320DD]" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 group-hover:text-[#7320DD] transition-colors">Visit us</h4>
                    <p className="text-muted-foreground text-sm">Come say hello at our office</p>
                    <address className="text-[#7320DD] not-italic mt-1 text-sm">
                      1337 Tech Street, Suit 420<br />
                      Portugal, DN 12345
                    </address>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="pt-8 border-t">
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <div className="flex flex-wrap gap-4">
                  <Link href="/auth/sign-up" className="text-[#7320DD] hover:underline">
                    Start free trial
                  </Link>
                  <Link href="/dashboard" className="text-[#7320DD] hover:underline">
                    View demo
                  </Link>
                  <Link href="mailto:sales@techquests.dev" className="text-[#7320DD] hover:underline">
                    Contact sales
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-24 px-4 border-t border-border/40 overflow-hidden">
        {/* Footer gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-[#7320DD]/5 to-background -z-10" />

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7320DD]/50 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#7320DD]/5 rounded-full blur-3xl -z-10" />
        <div className="absolute top-10 left-10 w-[200px] h-[200px] bg-[#9D5CFF]/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-x-3 mb-6 group cursor-pointer">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                  <Image src="/videmo.svg" alt="Logo" width={40} height={40} className="relative group-hover:rotate-12 transition-transform" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-[#7320DD] via-[#8540E8] to-[#9D5CFF] bg-clip-text text-transparent">
                  Videmo
                </span>
              </div>
              <p className="text-muted-foreground max-w-md text-lg leading-relaxed mb-8">
                The modern way to communicate with video. Record, share, and collaborate asynchronously.
              </p>
              <div className="flex gap-4">
                <a href="#" className="group/social w-12 h-12 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center hover:scale-110 transition-all border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] opacity-0 group-hover/social:opacity-100 transition-opacity" />
                  <Facebook className="w-5 h-5 text-[#7320DD] group-hover/social:text-white relative z-10 transition-colors" />
                </a>
                <a href="#" className="group/social w-12 h-12 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center hover:scale-110 transition-all border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] opacity-0 group-hover/social:opacity-100 transition-opacity" />
                  <Twitter className="w-5 h-5 text-[#7320DD] group-hover/social:text-white relative z-10 transition-colors" />
                </a>
                <a href="#" className="group/social w-12 h-12 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center hover:scale-110 transition-all border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] opacity-0 group-hover/social:opacity-100 transition-opacity" />
                  <Linkedin className="w-5 h-5 text-[#7320DD] group-hover/social:text-white relative z-10 transition-colors" />
                </a>
                <a href="#" className="group/social w-12 h-12 rounded-xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center hover:scale-110 transition-all border border-border/50 hover:border-[#7320DD]/50 hover:shadow-lg hover:shadow-[#7320DD]/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7320DD] to-[#9D5CFF] opacity-0 group-hover/social:opacity-100 transition-opacity" />
                  <Github className="w-5 h-5 text-[#7320DD] group-hover/social:text-white relative z-10 transition-colors" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-lg font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Product</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <FooterNav targetId="features">
                    <span className="hover:text-[#7320DD] transition-colors inline-flex items-center gap-2 group/link">
                      <ArrowRight className="size-4 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all" />
                      Features
                    </span>
                  </FooterNav>
                </li>
                <li>
                  <FooterNav targetId="pricing">
                    <span className="hover:text-[#7320DD] transition-colors inline-flex items-center gap-2 group/link">
                      <ArrowRight className="size-4 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all" />
                      Pricing
                    </span>
                  </FooterNav>
                </li>
                <li>
                  <FooterNav targetId="hero">
                    <span className="hover:text-[#7320DD] transition-colors inline-flex items-center gap-2 group/link">
                      <ArrowRight className="size-4 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all" />
                      Demo
                    </span>
                  </FooterNav>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-lg font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Company</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <FooterNav targetId="contact">
                    <span className="hover:text-[#7320DD] transition-colors inline-flex items-center gap-2 group/link">
                      <ArrowRight className="size-4 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all" />
                      Contact
                    </span>
                  </FooterNav>
                </li>
                <li>
                  <Link href="/auth/sign-up" className="hover:text-[#7320DD] transition-colors inline-flex items-center gap-2 group/link">
                    <ArrowRight className="size-4 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all" />
                    Get started
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar with CTA */}
          <div className="pt-10 border-t border-border/40">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-muted-foreground text-center md:text-left">
                © 2025 Videmo. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <Link href="/privacy" className="hover:text-[#7320DD] transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-[#7320DD] transition-colors">Terms of Service</Link>
                <Link href="/cookies" className="hover:text-[#7320DD] transition-colors">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main >
  );
}
