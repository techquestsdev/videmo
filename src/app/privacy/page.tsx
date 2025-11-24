import Link from "next/link";
import { ArrowLeft, Shield, Lock, Eye, Database, UserCheck, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: October 21, 2025
            </p>
          </div>

          {/* Introduction */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border/50">
            <p className="text-muted-foreground leading-relaxed">
              At Videmo, we take your privacy seriously. This Privacy Policy explains how we collect,
              use, disclose, and safeguard your information when you use our service. Please read this policy
              carefully to understand our practices.
            </p>
          </div>

          {/* Quick Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <Shield className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">Your Data is Protected</h3>
              <p className="text-sm text-muted-foreground">
                We use industry-standard encryption and security measures
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <Lock className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">You Control Your Data</h3>
              <p className="text-sm text-muted-foreground">
                Access, export, or delete your data at any time
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <Eye className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">Transparent Practices</h3>
              <p className="text-sm text-muted-foreground">
                We're clear about what data we collect and why
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/50 hover:border-[#7320DD]/30 transition-all">
              <UserCheck className="size-8 text-[#7320DD] mb-3" />
              <h3 className="font-bold mb-2">GDPR Compliant</h3>
              <p className="text-sm text-muted-foreground">
                We comply with international privacy regulations
              </p>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-12">
            {/* Section 1 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                  <Database className="size-4 text-[#7320DD]" />
                </span>
                Information We Collect
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Account Information</h3>
                  <p>
                    When you create an account, we collect your name, email address, and password.
                    You may also choose to provide additional profile information.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Video Content</h3>
                  <p>
                    We store the videos you record and upload, including metadata such as titles,
                    descriptions, and sharing settings.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Usage Data</h3>
                  <p>
                    We collect information about how you use our service, including features accessed,
                    time spent, and interaction patterns to improve our service.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Device Information</h3>
                  <p>
                    We collect device type, operating system, browser type, IP address, and general
                    location information for security and analytics purposes.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                  <FileText className="size-4 text-[#7320DD]" />
                </span>
                How We Use Your Information
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>We use the information we collect to:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Provide, maintain, and improve our service</li>
                  <li>Process your transactions and send related information</li>
                  <li>Send you technical notices, updates, and support messages</li>
                  <li>Respond to your comments, questions, and customer service requests</li>
                  <li>Communicate with you about products, services, and events</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                  <li>Detect, prevent, and address technical issues and security threats</li>
                  <li>Provide AI-powered features like transcription and analysis</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                  <Shield className="size-4 text-[#7320DD]" />
                </span>
                Data Sharing and Disclosure
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We do not sell your personal information. We may share your information in the following circumstances:
                </p>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">With Your Consent</h3>
                  <p>
                    When you explicitly share videos or invite team members, we share the necessary
                    information to facilitate collaboration.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Service Providers</h3>
                  <p>
                    We work with trusted third-party service providers who help us operate our service,
                    such as cloud hosting, payment processing, and analytics providers.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Legal Requirements</h3>
                  <p>
                    We may disclose your information if required by law or in response to valid legal
                    requests from authorities.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Business Transfers</h3>
                  <p>
                    If we are involved in a merger, acquisition, or sale of assets, your information
                    may be transferred as part of that transaction.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                  <Lock className="size-4 text-[#7320DD]" />
                </span>
                Data Security
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We implement appropriate technical and organizational security measures to protect
                  your information, including:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>End-to-end encryption for video content</li>
                  <li>Secure data centers with physical security controls</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Employee training on data protection practices</li>
                  <li>Multi-factor authentication options</li>
                  <li>Automatic security updates and patches</li>
                </ul>
                <p className="pt-2">
                  However, no method of transmission over the internet or electronic storage is 100% secure.
                  While we strive to protect your data, we cannot guarantee absolute security.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20">
                  <UserCheck className="size-4 text-[#7320DD]" />
                </span>
                Your Privacy Rights
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>Depending on your location, you may have the following rights:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your data</li>
                  <li><strong>Portability:</strong> Export your data in a machine-readable format</li>
                  <li><strong>Objection:</strong> Object to certain processing of your data</li>
                  <li><strong>Restriction:</strong> Request restriction of data processing</li>
                  <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing</li>
                </ul>
                <p className="pt-2">
                  To exercise these rights, contact us at privacy@techquests.dev or through your
                  account settings.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  6
                </span>
                Data Retention
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We retain your information for as long as your account is active or as needed to
                  provide you services. You can delete your account at any time, and we will delete
                  your data within 30 days, except where we're required to retain it for legal purposes.
                </p>
                <p>
                  Deleted videos are permanently removed from our servers after 30 days, though backup
                  copies may persist for an additional 90 days for disaster recovery purposes.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  7
                </span>
                Cookies and Application State
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We use cookies and similar technologies solely to maintain application state and ensure
                  the service functions properly. These cookies are essential for:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Keeping you logged in during your session</li>
                  <li>Remembering your preferences and settings</li>
                  <li>Maintaining the state of your workspace</li>
                  <li>Ensuring secure authentication</li>
                </ul>
                <p className="pt-2">
                  We do not use cookies for tracking, advertising, or collecting personal information beyond
                  what is necessary for the application to function. All cookies are strictly functional and
                  required for the service to work properly.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  8
                </span>
                Children's Privacy
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Our service is not intended for children under 13 years of age. We do not knowingly
                  collect personal information from children under 13. If you believe we have collected
                  information from a child under 13, please contact us immediately.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  9
                </span>
                International Data Transfers
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Your information may be transferred to and maintained on servers located outside of your
                  state, province, country, or other governmental jurisdiction where data protection laws
                  may differ. We ensure appropriate safeguards are in place for such transfers.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  10
                </span>
                Changes to This Policy
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any material
                  changes by posting the new policy on this page and updating the "Last updated" date.
                  We encourage you to review this policy periodically.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD] text-sm font-bold">
                  11
                </span>
                Contact Us
              </h2>
              <div className="pl-11 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="p-4 rounded-lg bg-muted/50 border border-border/50 space-y-2">
                  <p className="font-medium text-foreground">Email: privacy@techquests.dev</p>
                  <p className="font-medium text-foreground">Data Protection Officer: dpo@techquests.dev</p>
                  <p className="font-medium text-foreground">Address: 1337 Tech Street, Suit 420, Portugal, DN 12345</p>
                </div>
              </div>
            </section>
          </div>

          {/* CTA */}
          <div className="pt-8 border-t border-border/50">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 border border-[#7320DD]/20 text-center space-y-4">
              <h3 className="text-2xl font-bold">Your privacy matters to us</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join Videmo and experience secure, privacy-focused video communication.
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
