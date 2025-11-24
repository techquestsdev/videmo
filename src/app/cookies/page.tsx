import Link from "next/link";
import { ArrowLeft, Cookie, Shield, Settings, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#7320DD] transition-colors">
              <ArrowLeft className="size-4" />
              Back to Home
            </Link>
            <Link href="/auth/sign-up">
              <Button className="text-white font-semibold bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-16 lg:px-8 max-w-4xl">
        <div className="space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30">
                <Cookie className="size-8 text-[#7320DD]" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Cookie Policy
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Last updated: October 21, 2025
            </p>
          </div>

          {/* Introduction */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50">
            <p className="text-muted-foreground leading-relaxed">
              This Cookie Policy explains how Videmo uses cookies and similar technologies.
              We believe in transparency and want you to understand exactly what cookies we use and why.
            </p>
          </div>

          {/* Key Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <Shield className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">Essential Only</h3>
              <p className="text-sm text-muted-foreground">
                We only use cookies necessary for the app to function
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <Lock className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">No Tracking</h3>
              <p className="text-sm text-muted-foreground">
                We don't use cookies for advertising or tracking
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <Settings className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">Application State</h3>
              <p className="text-sm text-muted-foreground">
                Cookies help maintain your session and preferences
              </p>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-12">
            {/* Section 1 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  1
                </span>
                What Are Cookies?
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Cookies are small text files that are placed on your device when you visit a website.
                  They help websites remember information about your visit, making it easier and more
                  useful for you the next time you visit.
                </p>
                <p>
                  Cookies can be "session cookies" (deleted when you close your browser) or "persistent
                  cookies" (remain on your device until they expire or you delete them).
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  2
                </span>
                How We Use Cookies
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Videmo uses cookies strictly for essential application functionality. We do not
                  use cookies for advertising, analytics, or tracking purposes.
                </p>
                <div className="p-6 rounded-xl bg-muted/50 border border-border/50">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Cookie className="size-5 text-[#7320DD]" />
                    Our Cookie Uses:
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#7320DD] mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-foreground">Authentication:</strong> To keep you logged
                        in during your session and recognize you when you return
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#7320DD] mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-foreground">Preferences:</strong> To remember your settings,
                        theme choices, and workspace configurations
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#7320DD] mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-foreground">Security:</strong> To protect your account
                        from unauthorized access and ensure secure connections
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#7320DD] mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-foreground">Application State:</strong> To maintain the
                        state of your workspace, active projects, and current activities
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  3
                </span>
                Types of Cookies We Use
              </h2>
              <div className="pl-11 space-y-6">
                {/* Strictly Necessary */}
                <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-[#7320DD]/10 flex-shrink-0">
                      <Lock className="size-5 text-[#7320DD]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg">Strictly Necessary Cookies</h3>
                      <p className="text-muted-foreground">
                        These cookies are essential for the website to function properly. They enable core
                        functionality such as security, authentication, and accessibility features. The
                        website cannot function properly without these cookies.
                      </p>
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7320DD]/10 text-[#7320DD] text-sm font-medium">
                          <span className="w-2 h-2 rounded-full bg-[#7320DD]"></span>
                          Required - Cannot be disabled
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Session Management */}
                <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-[#7320DD]/10 flex-shrink-0">
                      <Settings className="size-5 text-[#7320DD]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg">Session Management Cookies</h3>
                      <p className="text-muted-foreground">
                        These cookies maintain your session state throughout your visit. They remember your
                        login status, current workspace, and active projects. These are temporary cookies
                        that are deleted when you close your browser.
                      </p>
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7320DD]/10 text-[#7320DD] text-sm font-medium">
                          <span className="w-2 h-2 rounded-full bg-[#7320DD]"></span>
                          Session cookies - Expires on browser close
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Preference Cookies */}
                <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-[#7320DD]/10 flex-shrink-0">
                      <Shield className="size-5 text-[#7320DD]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg">Preference Cookies</h3>
                      <p className="text-muted-foreground">
                        These cookies remember your choices and preferences, such as theme settings,
                        language preferences, and display options. They help provide a personalized
                        experience when you return to our service.
                      </p>
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7320DD]/10 text-[#7320DD] text-sm font-medium">
                          <span className="w-2 h-2 rounded-full bg-[#7320DD]"></span>
                          Persistent - Expires after 1 year
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  4
                </span>
                What We Don't Use Cookies For
              </h2>
              <div className="pl-11 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  We want to be clear about what we don't do with cookies:
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border/50">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <strong className="text-foreground">No Advertising:</strong>
                      <span className="text-muted-foreground ml-2">
                        We do not use cookies to track you across websites or serve targeted advertisements
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border/50">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <strong className="text-foreground">No Third-Party Tracking:</strong>
                      <span className="text-muted-foreground ml-2">
                        We do not allow third-party tracking cookies on our platform
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border/50">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <strong className="text-foreground">No Behavioral Profiling:</strong>
                      <span className="text-muted-foreground ml-2">
                        We do not build profiles of your behavior across websites
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border/50">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <strong className="text-foreground">No Data Selling:</strong>
                      <span className="text-muted-foreground ml-2">
                        We never sell cookie data or any other user data to third parties
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  5
                </span>
                Managing Cookies
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Most web browsers allow you to control cookies through their settings. However, since
                  Videmo only uses essential cookies, disabling them will prevent the application
                  from functioning properly.
                </p>
                <div className="p-6 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="flex gap-3">
                    <div className="text-amber-600 dark:text-amber-400 text-2xl">⚠️</div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Important Note</h3>
                      <p className="text-muted-foreground">
                        If you disable or block cookies, you will not be able to log in or use Videmo.
                        All cookies we use are essential for the service to function.
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Browser Cookie Settings:</h3>
                  <ul className="space-y-2 list-disc list-inside">
                    <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                    <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                    <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                    <li><strong>Edge:</strong> Settings → Cookies and site permissions → Cookies and site data</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  6
                </span>
                Changes to This Policy
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices
                  or for legal reasons. We will notify you of any material changes by posting the updated
                  policy on this page with a new "Last updated" date.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  7
                </span>
                Contact Us
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  If you have questions about our use of cookies, please contact us:
                </p>
                <div className="p-4 rounded-lg bg-muted/50 border border-border/50 space-y-2">
                  <p className="font-medium text-foreground">Email: privacy@techquests.dev</p>
                  <p className="font-medium text-foreground">Address: 1337 Tech Street, Suit 420, Portugal, DN 12345</p>
                </div>
              </div>
            </section>
          </div>

          {/* CTA */}
          <div className="pt-8 border-t border-border/50">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 border border-[#7320DD]/20 text-center space-y-4">
              <h3 className="text-2xl font-bold">Ready to experience privacy-first video communication?</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join Videmo where we only use cookies for what matters - making the app work for you.
              </p>
              <div className="flex justify-center">
                <Link href="/auth/sign-up">
                  <Button size="lg" className="text-white font-semibold bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90 shadow-lg shadow-[#7320DD]/20">
                    Create Free Account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2025 Videmo. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/terms" className="hover:text-[#7320DD] transition-colors font-medium">
                Terms of Service
              </Link>
              <Link href="/privacy" className="hover:text-[#7320DD] transition-colors font-medium">
                Privacy Policy
              </Link>
              <Link href="/cookies" className="hover:text-[#7320DD] transition-colors font-medium">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
