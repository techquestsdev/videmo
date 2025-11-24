import Image from "next/image";
import Link from "next/link";
import { Video, Sparkles, Users, Zap, CheckCircle2, ArrowRight, Star } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Auth Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-background to-muted/20">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center gap-x-3 group transition-transform hover:scale-105"
          >
            <div className="relative">
              <Image src="/videmo.svg" alt="Logo" width={44} height={44} className="transition-transform group-hover:rotate-12" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent">
              Videmo
            </span>
          </Link>

          {/* Auth Component */}
          <div className="flex justify-center">
            {children}
          </div>

          {/* Footer Links */}
          <div className="text-center space-y-4">
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to our{" "}
              <Link href="/terms" className="text-[#7320DD] hover:text-[#7320DD]/80 underline underline-offset-4 transition-colors">
                Terms of Service
              </Link>{", "}
              <Link href="/privacy" className="text-[#7320DD] hover:text-[#7320DD]/80 underline underline-offset-4 transition-colors">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/cookies" className="text-[#7320DD] hover:text-[#7320DD]/80 underline underline-offset-4 transition-colors">
                Cookies Policy
              </Link>
            </p>

            {/* Quick Stats */}
            <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground pt-4">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#7320DD]" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#7320DD]" />
                <span>No credit card</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-[#7320DD] via-[#8540E8] to-[#9D5CFF] relative overflow-hidden">
        {/* Animated Decorative Elements */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="absolute top-20 right-20 w-80 h-80 bg-white/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-16 py-12 text-white animate-in fade-in slide-in-from-right-8 duration-700">
          <div className="max-w-lg space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 shadow-xl w-fit">
              <Sparkles className="size-4 animate-pulse" />
              <span className="text-sm font-semibold">Trusted by 500K+ users worldwide</span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h2 className="text-5xl font-bold leading-tight tracking-tight">
                Welcome to the future of{" "}
                <span className="relative">
                  <span className="relative z-10">video communication</span>
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-white/20 -rotate-1" />
                </span>
              </h2>

              <p className="text-lg text-white/90 leading-relaxed">
                Join thousands of teams using Videmo to communicate better, faster, and more effectively.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/10 hover:border-white/20 hover:translate-x-1 group">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Video className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1.5 text-base">Record & Share Instantly</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Capture your screen and camera with one click. Share with a link in seconds.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/10 hover:border-white/20 hover:translate-x-1 group">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Users className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1.5 text-base">Collaborate Seamlessly</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Work together in shared workspaces. Comment and react in real-time.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/10 hover:border-white/20 hover:translate-x-1 group">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Zap className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1.5 text-base">AI-Powered Features</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Automatic transcriptions, summaries, and smart editing powered by AI.
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:bg-white/15 transition-all">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-white mb-4 leading-relaxed">
                "Videmo transformed how our remote team communicates. It's intuitive, fast, and our team actually <span className="font-semibold">loves</span> using it."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-white/30 to-white/10 flex items-center justify-center text-sm font-bold">
                  SJ
                </div>
                <div>
                  <p className="font-bold text-sm">Sarah Johnson</p>
                  <p className="text-white/70 text-xs">Head of Engineering, TechCorp</p>
                </div>
              </div>
            </div>

            {/* CTA Link */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors group"
            >
              <span>Learn more about Videmo</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
