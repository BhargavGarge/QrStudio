"use client"

import { Spotlight } from "@/components/spotlight"
import { BackgroundBeams } from "@/components/background-beams"
import { AnimatedCard } from "@/components/animated-card"
import { Button } from "@/components/ui/button"
import { Sparkles, BookOpen, Code, Rocket, FileText, Zap, Shield } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function DocsPage() {
  const sections = [
    {
      title: "Getting Started",
      icon: Rocket,
      gradient: "from-blue-500 to-cyan-500",
      items: [
        "Quick Start Guide",
        "Creating Your First QR Code",
        "Understanding Dynamic QR Codes",
        "Dashboard Overview",
      ],
    },
    {
      title: "API Reference",
      icon: Code,
      gradient: "from-purple-500 to-pink-500",
      items: ["Authentication", "QR Code Generation", "Analytics & Tracking", "Webhooks"],
    },
    {
      title: "Advanced Features",
      icon: Zap,
      gradient: "from-orange-500 to-red-500",
      items: ["Bulk QR Generation", "Custom Branding", "Team Management", "Integration Options"],
    },
    {
      title: "Security & Compliance",
      icon: Shield,
      gradient: "from-green-500 to-emerald-500",
      items: ["Data Protection", "GDPR Compliance", "SOC 2 Certification", "Best Practices"],
    },
  ]

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <BackgroundBeams className="opacity-40" />

      <div className="relative z-10">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgb(99, 102, 241)" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-20">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                QRStudio Pro
              </span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="/docs" className="text-foreground font-medium">
                Docs
              </Link>
              <Link href="/signin">
                <Button variant="outline" className="border-primary/50 hover:bg-primary/10 bg-transparent">
                  Sign In
                </Button>
              </Link>
              <Link href="/get-started">
                <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
            </div>
          </nav>

          {/* Docs Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
            >
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Documentation</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-6xl md:text-7xl font-bold mb-6 text-balance"
            >
              Learn QRStudio Pro
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Everything you need to master QR code generation and analytics
            </motion.p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                title: "Quick Start",
                description: "Get up and running in 5 minutes",
                icon: Rocket,
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                title: "API Docs",
                description: "Complete API reference and examples",
                icon: Code,
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "Guides",
                description: "Step-by-step tutorials and best practices",
                icon: FileText,
                gradient: "from-orange-500 to-red-500",
              },
            ].map((link, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="h-full p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 cursor-pointer">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${link.gradient} flex items-center justify-center mb-4`}
                  >
                    <link.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{link.title}</h3>
                  <p className="text-muted-foreground">{link.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Documentation Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {sections.map((section, idx) => (
              <AnimatedCard key={idx}>
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${section.gradient} flex items-center justify-center mb-4`}
                >
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                <ul className="space-y-3">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <a
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            ))}
          </div>

          {/* Code Example */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-8">Quick Example</h2>
            <AnimatedCard className="max-w-4xl mx-auto">
              <pre className="text-sm overflow-x-auto">
                <code className="text-primary">{`// Create a dynamic QR code
const qrCode = await fetch('https://api.qrstudio.pro/v1/qr', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    type: 'url',
    content: 'https://example.com',
    dynamic: true,
    customization: {
      fgColor: '#6366f1',
      logo: 'https://example.com/logo.png'
    }
  })
});

const data = await qrCode.json();
console.log(data.qrCodeUrl); // Your QR code image URL`}</code>
              </pre>
            </AnimatedCard>
          </div>

          {/* CTA */}
          <div className="text-center py-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
            <h2 className="text-4xl font-bold mb-4">Need help?</h2>
            <p className="text-lg text-muted-foreground mb-6">Our support team is here to assist you 24/7</p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
