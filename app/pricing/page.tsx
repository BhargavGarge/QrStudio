"use client"

import { Spotlight } from "@/components/spotlight"
import { BackgroundBeams } from "@/components/background-beams"
import { ParticlesBackground } from "@/components/particles-background"
import { Button } from "@/components/ui/button"
import { Sparkles, Check, Zap } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "forever",
      description: "Perfect for individuals and small projects",
      features: ["100 QR codes per month", "Basic analytics", "Standard support", "PNG export", "1 user"],
      cta: "Get Started",
      popular: false,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Professional",
      price: "$49",
      period: "per month",
      description: "For growing businesses and marketing teams",
      features: [
        "Unlimited QR codes",
        "Advanced analytics",
        "Priority support",
        "SVG, PNG, PDF export",
        "10 users",
        "Custom branding",
        "Bulk generation",
        "API access",
      ],
      cta: "Start Free Trial",
      popular: true,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact sales",
      description: "For large organizations with custom needs",
      features: [
        "Everything in Professional",
        "Unlimited users",
        "Dedicated support",
        "Custom integrations",
        "SLA guarantee",
        "Advanced security",
        "White-label solution",
        "Custom contracts",
      ],
      cta: "Contact Sales",
      popular: false,
      gradient: "from-orange-500 to-red-500",
    },
  ]

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <BackgroundBeams className="opacity-40" />
      <ParticlesBackground />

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
              <Link href="/pricing" className="text-foreground font-medium">
                Pricing
              </Link>
              <Link href="/docs" className="text-muted-foreground hover:text-foreground transition-colors">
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

          {/* Pricing Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
            >
              <span className="text-sm text-primary font-medium">Simple, transparent pricing</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-6xl md:text-7xl font-bold mb-6 text-balance"
            >
              Choose your plan
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Start free and scale as you grow. All plans include a 14-day free trial.
            </motion.p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`relative group ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-medium flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </div>
                )}

                <div
                  className={`h-full p-8 rounded-2xl border ${plan.popular ? "border-primary bg-card" : "border-border/50 bg-card/50"} backdrop-blur-sm hover:border-primary/50 transition-all duration-300`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} mb-6 flex items-center justify-center`}
                  >
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground ml-2">/{plan.period}</span>}
                  </div>

                  <Link href="/get-started">
                    <Button
                      className={`w-full mb-8 ${plan.popular ? "bg-primary hover:bg-primary/90" : "bg-card hover:bg-card/80 border border-border"}`}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>

                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Frequently asked questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: "Can I change plans later?",
                  a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit cards, PayPal, and wire transfers for enterprise plans.",
                },
                {
                  q: "Is there a free trial?",
                  a: "Yes! All paid plans include a 14-day free trial with full access to all features.",
                },
                {
                  q: "What happens to my QR codes if I cancel?",
                  a: "Your QR codes remain active for 30 days after cancellation, giving you time to migrate.",
                },
              ].map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm"
                >
                  <h3 className="text-lg font-bold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
