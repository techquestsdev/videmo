"use client";

import { Button } from "@/components/ui/button";
import { Menu, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";

export function LandingPage() {
  const { isSignedIn } = useUser();
  console.log("isSignedIn", isSignedIn);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 lg:px-8">
        <div className="flex w-full justify-between items-center relative">
          {/* Logo */}
          <Link href="/" className="text-2xl md:text-3xl font-semibold flex items-center gap-x-3 hover:opacity-80 transition-opacity group">
            <div className="relative">
              <Image src="/videmo.svg" alt="Logo" width={40} height={40} className="group-hover:rotate-12 transition-transform" />
            </div>
            <span className="hidden sm:inline bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent">
              Videmo
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-x-8 items-center">
            <button
              onClick={() => scrollToSection("features")}
              className="text-base font-medium text-muted-foreground hover:text-[#7320DD] transition-colors relative group"
            >
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("use-cases")}
              className="text-base font-medium text-muted-foreground hover:text-[#7320DD] transition-colors relative group"
            >
              Use Cases
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-base font-medium text-muted-foreground hover:text-[#7320DD] transition-colors relative group"
            >
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-base font-medium text-muted-foreground hover:text-[#7320DD] transition-colors relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] group-hover:w-full transition-all duration-300" />
            </button>
          </nav>

          {/* Desktop CTA Buttons */}
          {isSignedIn ? (
            <Link href="/dashboard">
              <Button className="text-white font-semibold bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90 shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all">
                Dashboard
              </Button>
            </Link>
          ) : (
            <div className="hidden lg:flex gap-x-3 items-center">
              <Link href="/auth/sign-in">
                <Button variant="ghost" className="text-base hover:text-[#7320DD] hover:bg-[#7320DD]/5">
                  <User className="size-4 mr-2" />
                  Login
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="text-white font-semibold bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90 shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all">
                  Get started free
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 hover:bg-[#7320DD]/5 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 mt-4 lg:hidden bg-gradient-to-br from-card to-card/50 backdrop-blur-xl border border-border/50 rounded-2xl shadow-xl shadow-[#7320DD]/5 p-6 z-50 mx-4">
              <nav className="flex flex-col gap-4">
                <button
                  onClick={() => scrollToSection("features")}
                  className="text-lg font-medium text-left py-2 hover:text-[#7320DD] transition-colors"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection("use-cases")}
                  className="text-lg font-medium text-left py-2 hover:text-[#7320DD] transition-colors"
                >
                  Use Cases
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="text-lg font-medium text-left py-2 hover:text-[#7320DD] transition-colors"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-lg font-medium text-left py-2 hover:text-[#7320DD] transition-colors"
                >
                  Contact
                </button>
                {isSignedIn ? (
                  <Link href="/dashboard">
                    <Button className="w-full text-base bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90 shadow-lg shadow-[#7320DD]/20">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <div className="border-t pt-4 mt-2 flex flex-col gap-3">
                    <Link href="/auth/sign-in">
                      <Button variant="outline" className="w-full text-base border-border/50 hover:border-[#7320DD]/30">
                        <User className="size-4 mr-2" />
                        Login
                      </Button>
                    </Link>
                    <Link href="/auth/sign-up">
                      <Button className="w-full text-white font-semibold bg-gradient-to-r from-[#7320DD] to-[#8540E8] hover:from-[#7320DD]/90 hover:to-[#8540E8]/90 shadow-lg shadow-[#7320DD]/20">
                        Get started free
                      </Button>
                    </Link>
                  </div>
                )}
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
