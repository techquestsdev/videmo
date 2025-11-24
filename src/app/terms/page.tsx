import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TermsPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: October 21, 2025
            </p>
          </div>

          {/* Introduction */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50">
            <p className="text-muted-foreground leading-relaxed">
              Welcome to Videmo ("we," "our," or "us"). By accessing or using our service,
              you agree to be bound by these Terms of Service. Please read them carefully.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-12">
            {/* Section 1 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  1
                </span>
                Acceptance of Terms
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  By creating an account or using Videmo, you acknowledge that you have read,
                  understood, and agree to be bound by these Terms of Service and our Privacy Policy.
                </p>
                <p>
                  If you do not agree to these terms, you may not access or use our service.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  2
                </span>
                Description of Service
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Videmo is a cloud-based video communication platform that allows users to:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Record screen and camera videos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Share videos with team members and clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Collaborate through comments and reactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-5 text-[#7320DD] flex-shrink-0 mt-0.5" />
                    <span>Access AI-powered transcription and analysis tools</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  3
                </span>
                User Accounts
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  To use Videmo, you must create an account. You agree to:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Notify us immediately of any unauthorized access</li>
                  <li>Be responsible for all activities under your account</li>
                  <li>Not share your account with others</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  4
                </span>
                Acceptable Use
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>You agree not to use Videmo to:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Violate any laws or regulations</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Upload malicious code or viruses</li>
                  <li>Harass, abuse, or harm others</li>
                  <li>Upload illegal, offensive, or inappropriate content</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with the service's operation</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  5
                </span>
                Content Ownership and Rights
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  You retain all rights to the content you upload to Videmo. By uploading content,
                  you grant us a license to store, process, and display your content solely for the purpose
                  of providing our service.
                </p>
                <p>
                  You represent that you have all necessary rights to the content you upload and that it
                  does not violate any third-party rights.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  6
                </span>
                Subscription and Payment
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Videmo offers both free and paid subscription plans. Paid subscriptions are billed
                  on a recurring basis (monthly or annually) until canceled.
                </p>
                <p>
                  You can cancel your subscription at any time. Refunds are provided in accordance with our
                  14-day money-back guarantee policy.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  7
                </span>
                Termination
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We reserve the right to suspend or terminate your account if you violate these Terms of
                  Service or engage in fraudulent or illegal activities.
                </p>
                <p>
                  You may terminate your account at any time through your account settings or by contacting
                  our support team.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  8
                </span>
                Disclaimer of Warranties
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Videmo is provided "as is" without warranties of any kind. We do not guarantee that
                  the service will be uninterrupted, error-free, or completely secure.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  9
                </span>
                Limitation of Liability
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  To the maximum extent permitted by law, Videmo shall not be liable for any indirect,
                  incidental, special, consequential, or punitive damages resulting from your use of the service.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  10
                </span>
                Changes to Terms
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We reserve the right to modify these Terms of Service at any time. We will notify users of
                  significant changes via email or through the service. Continued use of Videmo after
                  changes constitutes acceptance of the new terms.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  11
                </span>
                Contact Information
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  If you have questions about these Terms of Service, please contact us at:
                </p>
                <div className="p-4 rounded-lg bg-muted/50 border border-border/50">
                  <p className="font-medium text-foreground">Email: legal@techquests.dev</p>
                  <p className="font-medium text-foreground">Address: 1337 Tech Street, Suit 420, Portugal, DN 12345</p>
                </div>
              </div>
            </section>
          </div>

          {/* CTA */}
          <div className="pt-8 border-t border-border/50">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 border border-[#7320DD]/20 text-center space-y-4">
              <h3 className="text-2xl font-bold">Ready to get started?</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join thousands of teams using Videmo to communicate better.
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
                Cookies Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
