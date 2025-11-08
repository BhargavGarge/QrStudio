"use client";

import { Spotlight } from "@/components/spotlight";
import { TextGenerateEffect } from "@/components/text-generate-effect";
import { BackgroundBeams } from "@/components/background-beams";
import { QRGenerator } from "@/components/qr-generator";
import {
  Sparkles,
  BarChart3,
  Users,
  Shield,
  Globe,
  Layers,
  Palette,
  Download,
  Lock,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      title: "Dynamic QR Codes",
      description:
        "Edit destination content without changing the QR image. Perfect for print materials and long-term campaigns.",
      icon: Sparkles,
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      demo: (
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          className="w-full h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center"
        >
          <div className="w-20 h-20 bg-white rounded-lg shadow-xl animate-pulse" />
        </motion.div>
      ),
    },
    {
      title: "Real-Time Analytics",
      description:
        "Track scans, geographic locations, device types, and user behavior with comprehensive dashboards.",
      icon: BarChart3,
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      demo: (
        <div className="w-full h-32 flex items-end justify-around gap-2">
          {[60, 80, 40, 90, 70].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{
                duration: 1,
                delay: i * 0.1,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 2,
              }}
              className="w-full bg-gradient-to-t from-purple-500 to-pink-500 rounded-t"
            />
          ))}
        </div>
      ),
    },
    {
      title: "Team Collaboration",
      description:
        "Multi-user access with role-based permissions for seamless teamwork.",
      icon: Users,
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      demo: (
        <div className="w-full h-32 flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Number.POSITIVE_INFINITY,
              }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 border-4 border-white shadow-lg"
            />
          ))}
        </div>
      ),
    },
    {
      title: "Enterprise Security",
      description:
        "Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards.",
      icon: Shield,
      gradient: "from-red-500 via-orange-500 to-yellow-500",
      demo: (
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-full h-32 flex items-center justify-center"
        >
          <Lock className="w-16 h-16 text-orange-500" />
        </motion.div>
      ),
    },
    {
      title: "Bulk Generation",
      description:
        "Generate thousands of QR codes in seconds with our optimized engine and CSV import.",
      icon: Layers,
      gradient: "from-indigo-500 via-blue-500 to-cyan-500",
      demo: (
        <div className="w-full h-32 grid grid-cols-4 gap-2 p-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="bg-gradient-to-br from-indigo-500 to-blue-500 rounded"
            />
          ))}
        </div>
      ),
    },
    {
      title: "Custom Branding",
      description:
        "Add logos, colors, and frames to match your brand identity perfectly.",
      icon: Palette,
      gradient: "from-pink-500 via-rose-500 to-red-500",
      demo: (
        <motion.div className="w-full h-32 relative overflow-hidden rounded-lg">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500"
          />
        </motion.div>
      ),
    },
    {
      title: "Export Formats",
      description:
        "Download in SVG, PNG, or PDF formats at any resolution for any use case.",
      icon: Download,
      gradient: "from-yellow-500 via-orange-500 to-red-500",
      demo: (
        <div className="w-full h-32 flex items-center justify-center gap-3">
          {["SVG", "PNG", "PDF"].map((format, i) => (
            <motion.div
              key={format}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.4,
                repeat: Number.POSITIVE_INFINITY,
              }}
              className="px-4 py-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg text-white font-bold text-sm"
            >
              {format}
            </motion.div>
          ))}
        </div>
      ),
    },
    {
      title: "Mobile Optimized",
      description:
        "Perfect scanning experience across all devices with responsive design.",
      icon: Smartphone,
      gradient: "from-cyan-500 via-teal-500 to-green-500",
      demo: (
        <motion.div
          animate={{ rotateY: [0, 180, 360] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-full h-32 flex items-center justify-center"
        >
          <Smartphone className="w-16 h-16 text-teal-500" />
        </motion.div>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <BackgroundBeams className="opacity-40" />

      {/* Hero Section */}
      <div className="relative z-10">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="rgb(99, 102, 241)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-20 pb-16">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-12 md:mb-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
              </div>
              <span className="text-lg md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                QRStudio Pro
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="/pricing"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/docs"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Docs
              </Link>
              <Link href="/signin">
                <Button
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10 bg-transparent"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/get-started">
                <Button className="bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
              </Link>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center z-50"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }
                }
                className="w-6 h-0.5 bg-foreground transition-all origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-0.5 bg-foreground transition-all"
              />
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                }
                className="w-6 h-0.5 bg-foreground transition-all origin-center"
              />
            </button>
          </nav>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, x: "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-0 z-40 md:hidden bg-background/95 backdrop-blur-lg"
              >
                <div className="flex flex-col items-center justify-center h-full gap-8 p-8">
                  <Link
                    href="/#features"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Features
                  </Link>
                  <Link
                    href="/pricing"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Pricing
                  </Link>
                  <Link
                    href="/docs"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Docs
                  </Link>
                  <Link
                    href="/signin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full max-w-xs"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full border-primary/50 hover:bg-primary/10 bg-transparent"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link
                    href="/get-started"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full max-w-xs"
                  >
                    <Button
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero Content */}
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-block mb-4 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-xs md:text-sm text-primary font-medium">
                Trusted by 50,000+ businesses worldwide
              </span>
            </div>

            <TextGenerateEffect
              words="The Enterprise-Grade QR Code Platform for Modern Businesses"
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-center max-w-5xl mx-auto mb-6 md:mb-8 text-balance px-4"
            />

            <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed px-4">
              {
                "Create, manage, and track dynamic QR codes with advanced analytics. Enterprise security meets intuitive design."
              }
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-12 md:mb-20 px-4">
              <Link href="/get-started" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-base md:text-lg h-12 md:h-14 px-6 md:px-8"
                >
                  Start Free Trial
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-primary/50 hover:bg-primary/10 text-base md:text-lg h-12 md:h-14 px-6 md:px-8 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>
          </div>

          {/* QR Generator */}
          <div className="mb-20 md:mb-32">
            <QRGenerator />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-20 md:mb-32">
            {[
              { label: "QR Codes Generated", value: "10M+", icon: Sparkles },
              { label: "Active Users", value: "50K+", icon: Users },
              { label: "Countries Served", value: "150+", icon: Globe },
              { label: "Uptime", value: "99.99%", icon: Shield },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center p-4 md:p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center justify-center gap-2 text-primary mb-2">
                  <stat.icon className="w-4 h-4 md:w-5 md:h-5" />
                  <p className="text-2xl md:text-4xl font-bold">{stat.value}</p>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div id="features" className="mb-20 md:mb-32">
            <div className="text-center mb-12 md:mb-16 px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
                  Everything you need to succeed
                </h2>
                <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Enterprise features that scale with your business
                </p>
              </motion.div>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group cursor-pointer"
                >
                  {/* Glow effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-2xl blur-2xl`}
                  />

                  {/* Card */}
                  <div className="relative h-full p-4 md:p-6 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-2xl">
                    {/* Animated demo */}
                    <div className="mb-4 overflow-hidden rounded-lg">
                      {feature.demo}
                    </div>

                    {/* Icon */}
                    <div className="mb-4 relative">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
                      >
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-base md:text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center py-12 md:py-20 px-4 md:px-8 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance">
                Ready to transform your QR strategy?
              </h2>
              <p className="text-base md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
                Join thousands of businesses using QRStudio Pro to connect with
                their customers
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
                <Link href="/get-started" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-base md:text-lg h-12 md:h-14 px-6 md:px-8"
                  >
                    Get Started Free
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-foreground/20 hover:bg-foreground/10 text-base md:text-lg h-12 md:h-14 px-6 md:px-8 bg-transparent"
                >
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-20 md:mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-lg md:text-xl font-bold">QRStudio Pro</span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground">
              © 2025 QRStudio Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
