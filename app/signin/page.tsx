"use client"

import { Spotlight } from "@/components/spotlight"
import { BackgroundBeams } from "@/components/background-beams"
import { FloatingQR } from "@/components/floating-qr"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Github, Mail } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      <BackgroundBeams className="opacity-40" />

      <div className="relative z-10 w-full">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgb(99, 102, 241)" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-12 absolute top-8 left-8 right-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                QRStudio Pro
              </span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-20">
            {/* Left Side - Animated Visual */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
                <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-3xl p-12">
                  <FloatingQR />
                  <div className="mt-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Welcome back!</h2>
                    <p className="text-muted-foreground">Sign in to access your QR codes and analytics</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Sign In Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md mx-auto"
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2">Sign in to your account</h1>
                  <p className="text-muted-foreground">
                    Don't have an account?{" "}
                    <Link href="/get-started" className="text-primary hover:underline">
                      Get started
                    </Link>
                  </p>
                </div>

                {/* Social Sign In */}
                <div className="space-y-3 mb-6">
                  <Button variant="outline" className="w-full h-12 bg-transparent" size="lg">
                    <Github className="w-5 h-5 mr-2" />
                    Continue with GitHub
                  </Button>
                  <Button variant="outline" className="w-full h-12 bg-transparent" size="lg">
                    <Mail className="w-5 h-5 mr-2" />
                    Continue with Google
                  </Button>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border/50" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-card text-muted-foreground">Or continue with email</span>
                  </div>
                </div>

                {/* Email Sign In Form */}
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="mt-1.5 h-12 bg-background/50"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label htmlFor="password">Password</Label>
                      <a href="#" className="text-sm text-primary hover:underline">
                        Forgot password?
                      </a>
                    </div>
                    <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-background/50" />
                  </div>

                  <Button className="w-full h-12 bg-primary hover:bg-primary/90" size="lg">
                    Sign in
                  </Button>
                </form>

                <p className="text-xs text-muted-foreground text-center mt-6">
                  By signing in, you agree to our{" "}
                  <a href="#" className="text-primary hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}
