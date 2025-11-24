'use client';

import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Apple, Monitor, Zap, Edit3 } from "lucide-react";
import Link from "next/link";

const platforms = [
  {
    name: "macOS",
    icon: Apple,
    description: "For Apple computers (Intel & Apple Silicon)",
    versions: [
      {
        arch: "Apple Silicon (M1/M2/M3)",
        link: "#",
        downloadName: "videmo-mac-arm64.dmg",
      },
      {
        arch: "Intel",
        link: "#",
        downloadName: "videmo-mac-x64.dmg",
      },
    ],
  },
  {
    name: "Windows",
    icon: Monitor,
    description: "For Windows computers",
    versions: [
      {
        arch: "64-bit",
        link: "#",
        downloadName: "videmo-win-x64.exe",
      },
    ],
  },
  {
    name: "Linux",
    icon: Zap,
    description: "For Linux computers",
    versions: [
      {
        arch: "64-bit",
        link: "#",
        downloadName: "videmo-linux-x64.AppImage",
      },
    ],
  },
];

export default function RecordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </Link>
          <h1 className="text-lg font-bold text-foreground">Download Videmo</h1>
          <div className="w-[120px]" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction Section */}
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Start Recording with Videmo
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Download and install Videmo, our desktop recording application.
              It supports Windows, macOS, and Linux. Your recordings will automatically appear in your personal workspace.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {[
              {
                title: "High Quality Recording",
                description: "Record in up to 4K resolution with lossless audio",
              },
              {
                title: "Built-in Editing",
                description: "Trim, cut, and edit recordings before uploading - coming soon",
                wip: true,
              },
              {
                title: "Auto Upload",
                description: "Automatically upload to your workspace when recording ends",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors"
              >
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  {feature.title}
                  {feature.wip && <span className="text-yellow-600 font-semibold text-xs">[WIP]</span>}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Platform Downloads */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">Download for Your Platform</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {platforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <div
                    key={platform.name}
                    className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-[#7320DD]/30 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30">
                        <Icon size={24} className="text-[#7320DD]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{platform.name}</h4>
                        <p className="text-xs text-muted-foreground">{platform.description}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {platform.versions.map((version, idx) => (
                        <a
                          key={idx}
                          href={version.link}
                          download
                          className="w-full flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50 hover:bg-gradient-to-r hover:from-[#7320DD]/10 hover:to-[#9D5CFF]/10 hover:border-[#7320DD]/30 transition-all duration-200 group"
                        >
                          <div className="flex items-center gap-2">
                            <Download size={16} className="text-[#7320DD] group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                              <p className="text-sm font-medium text-foreground">{version.arch}</p>
                              <p className="text-xs text-muted-foreground">{version.downloadName}</p>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Installation Instructions */}
          <div className="mt-16 space-y-8">
            <h3 className="text-2xl font-bold text-foreground">Installation Instructions</h3>

            {/* macOS Instructions */}
            <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
              <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <Apple size={20} className="text-[#7320DD]" />
                macOS Installation
              </h4>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">1.</span>
                  <span>Download the appropriate .dmg file for your Mac (Apple Silicon or Intel)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">2.</span>
                  <span>Double-click the .dmg file to mount the disk image</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">3.</span>
                  <span>Drag the app icon to the Applications folder</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">4.</span>
                  <span>Open Applications folder and launch the app</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">5.</span>
                  <span>You may need to allow the app in System Preferences &gt; Security & Privacy</span>
                </li>
              </ol>
            </div>

            {/* Windows Instructions */}
            <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
              <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <Monitor size={20} className="text-[#7320DD]" />
                Windows Installation
              </h4>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">1.</span>
                  <span>Download the .exe installer file</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">2.</span>
                  <span>Double-click the .exe file to run the installer</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">3.</span>
                  <span>Follow the installation wizard prompts</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">4.</span>
                  <span>Click "Finish" and the app will launch automatically</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">5.</span>
                  <span>If prompted by Windows Defender, click "More info" then "Run anyway"</span>
                </li>
              </ol>
            </div>

            {/* Linux Instructions */}
            <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
              <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <Zap size={20} className="text-[#7320DD]" />
                Linux Installation
              </h4>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">1.</span>
                  <span>Download the .AppImage file</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">2.</span>
                  <span>Make the file executable: <code className="bg-background/50 px-2 py-1 rounded text-sm font-mono">chmod +x videmo-linux-x64.AppImage</code></span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">3.</span>
                  <span>Double-click the AppImage file or run: <code className="bg-background/50 px-2 py-1 rounded text-sm font-mono">./videmo-linux-x64.AppImage</code></span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#7320DD] flex-shrink-0">4.</span>
                  <span>The app will launch immediately</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Getting Started */}
          <div className="mt-16 p-8 rounded-xl border border-border/50 bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-foreground mb-6">Quick Start</h3>

            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-[#7320DD] font-bold flex-shrink-0">1.</span>
                <span>Sign in with your account credentials</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#7320DD] font-bold flex-shrink-0">2.</span>
                <span>Configure your recording settings: select camera, microphone, audio input, and screen to share</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#7320DD] font-bold flex-shrink-0">3.</span>
                <span>Click "Record" to start capturing your screen</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#7320DD] font-bold flex-shrink-0">4.</span>
                <span><span className="text-yellow-600 font-semibold">[WIP]</span> Edit your recording using built-in tools (coming soon)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#7320DD] font-bold flex-shrink-0">5.</span>
                <span>Click "Upload" and your video automatically appears in your personal workspace</span>
              </li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
