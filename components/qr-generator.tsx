"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Link, Mail, Phone, Wifi, MessageSquare, Sparkles } from "lucide-react"
import { Button as MovingButton } from "@/components/moving-border"
import QRCode from "qrcode"
import { motion } from "framer-motion"

export function QRGenerator() {
  const [activeTab, setActiveTab] = useState("url")
  const [qrDataUrl, setQrDataUrl] = useState("")
  const [colors, setColors] = useState({ foreground: "#000000", background: "#FFFFFF" })
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [qrData, setQrData] = useState({
    url: "",
    text: "",
    email: "",
    phone: "",
    wifi: { ssid: "", password: "" },
    sms: { number: "", message: "" },
  })

  useEffect(() => {
    generateQRCode()
  }, [qrData, activeTab, colors])

  const getCurrentData = () => {
    switch (activeTab) {
      case "url":
        return qrData.url || "https://qrstudio.pro"
      case "text":
        return qrData.text || "QRStudio Pro - Enterprise QR Solutions"
      case "email":
        return qrData.email ? `mailto:${qrData.email}` : "mailto:hello@qrstudio.pro"
      case "phone":
        return qrData.phone ? `tel:${qrData.phone}` : "tel:+15551234567"
      case "wifi":
        return `WIFI:T:WPA;S:${qrData.wifi.ssid || "MyNetwork"};P:${qrData.wifi.password || "password"};;`
      case "sms":
        return `sms:${qrData.sms.number || "+15551234567"}${qrData.sms.message ? `?body=${encodeURIComponent(qrData.sms.message)}` : ""}`
      default:
        return "https://qrstudio.pro"
    }
  }

  const generateQRCode = async () => {
    const data = getCurrentData()

    try {
      const url = await QRCode.toDataURL(data, {
        width: 400,
        margin: 2,
        color: {
          dark: colors.foreground,
          light: colors.background,
        },
        errorCorrectionLevel: "H",
      })
      setQrDataUrl(url)

      // Also draw to canvas for download
      if (canvasRef.current) {
        QRCode.toCanvas(canvasRef.current, data, {
          width: 800,
          margin: 2,
          color: {
            dark: colors.foreground,
            light: colors.background,
          },
          errorCorrectionLevel: "H",
        })
      }
    } catch (err) {
      console.error("Error generating QR code:", err)
    }
  }

  const handleDownload = () => {
    if (!canvasRef.current) return

    const link = document.createElement("a")
    link.download = `qrcode-${activeTab}-${Date.now()}.png`
    link.href = canvasRef.current.toDataURL()
    link.click()
  }

  return (
    <Card className="w-full max-w-6xl mx-auto bg-gradient-to-br from-card/90 to-card/50 backdrop-blur-xl border-primary/20 p-8 shadow-2xl relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-pulse" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center"
          >
            <Sparkles className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              QR Code Generator
            </h2>
            <p className="text-sm text-muted-foreground">Create your QR code in seconds</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-secondary/50 p-1 rounded-xl">
            <TabsTrigger
              value="url"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <Link className="w-4 h-4" />
              URL
            </TabsTrigger>
            <TabsTrigger
              value="text"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <MessageSquare className="w-4 h-4" />
              Text
            </TabsTrigger>
            <TabsTrigger
              value="email"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <Mail className="w-4 h-4" />
              Email
            </TabsTrigger>
            <TabsTrigger
              value="phone"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <Phone className="w-4 h-4" />
              Phone
            </TabsTrigger>
            <TabsTrigger
              value="wifi"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <Wifi className="w-4 h-4" />
              WiFi
            </TabsTrigger>
            <TabsTrigger
              value="sms"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              <MessageSquare className="w-4 h-4" />
              SMS
            </TabsTrigger>
          </TabsList>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TabsContent value="url" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="url">Website URL</Label>
                <Input
                  id="url"
                  placeholder="https://example.com"
                  value={qrData.url}
                  onChange={(e) => setQrData({ ...qrData, url: e.target.value })}
                  className="bg-secondary/30 border-primary/20 focus:border-primary"
                />
              </div>
            </TabsContent>

            <TabsContent value="text" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="text">Text Content</Label>
                <Input
                  id="text"
                  placeholder="Enter your text here"
                  value={qrData.text}
                  onChange={(e) => setQrData({ ...qrData, text: e.target.value })}
                  className="bg-secondary/30 border-primary/20 focus:border-primary"
                />
              </div>
            </TabsContent>

            <TabsContent value="email" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="contact@example.com"
                  value={qrData.email}
                  onChange={(e) => setQrData({ ...qrData, email: e.target.value })}
                  className="bg-secondary/30 border-primary/20 focus:border-primary"
                />
              </div>
            </TabsContent>

            <TabsContent value="phone" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={qrData.phone}
                  onChange={(e) => setQrData({ ...qrData, phone: e.target.value })}
                  className="bg-secondary/30 border-primary/20 focus:border-primary"
                />
              </div>
            </TabsContent>

            <TabsContent value="wifi" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ssid">Network Name (SSID)</Label>
                  <Input
                    id="ssid"
                    placeholder="MyWiFiNetwork"
                    value={qrData.wifi.ssid}
                    onChange={(e) =>
                      setQrData({
                        ...qrData,
                        wifi: { ...qrData.wifi, ssid: e.target.value },
                      })
                    }
                    className="bg-secondary/30 border-primary/20 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="********"
                    value={qrData.wifi.password}
                    onChange={(e) =>
                      setQrData({
                        ...qrData,
                        wifi: { ...qrData.wifi, password: e.target.value },
                      })
                    }
                    className="bg-secondary/30 border-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="sms" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sms-number">Phone Number</Label>
                  <Input
                    id="sms-number"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={qrData.sms.number}
                    onChange={(e) =>
                      setQrData({
                        ...qrData,
                        sms: { ...qrData.sms, number: e.target.value },
                      })
                    }
                    className="bg-secondary/30 border-primary/20 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sms-message">Message</Label>
                  <Input
                    id="sms-message"
                    placeholder="Your message here"
                    value={qrData.sms.message}
                    onChange={(e) =>
                      setQrData({
                        ...qrData,
                        sms: { ...qrData.sms, message: e.target.value },
                      })
                    }
                    className="bg-secondary/30 border-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </TabsContent>
          </motion.div>
        </Tabs>

        <div className="mt-8 grid lg:grid-cols-2 gap-8">
          {/* Customization Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Customize Your QR
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="color">Foreground Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="color"
                    type="color"
                    value={colors.foreground}
                    onChange={(e) => setColors({ ...colors, foreground: e.target.value })}
                    className="w-20 h-12 cursor-pointer bg-secondary/30 border-primary/20"
                  />
                  <Input
                    type="text"
                    value={colors.foreground}
                    onChange={(e) => setColors({ ...colors, foreground: e.target.value })}
                    className="bg-secondary/30 border-primary/20 focus:border-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bg-color">Background Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="bg-color"
                    type="color"
                    value={colors.background}
                    onChange={(e) => setColors({ ...colors, background: e.target.value })}
                    className="w-20 h-12 cursor-pointer bg-secondary/30 border-primary/20"
                  />
                  <Input
                    type="text"
                    value={colors.background}
                    onChange={(e) => setColors({ ...colors, background: e.target.value })}
                    className="bg-secondary/30 border-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* QR Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="relative group">
              {/* Animated glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300" />

              {/* QR Container */}
              <motion.div
                whileHover={{ scale: 1.05, rotateZ: 2 }}
                className="relative bg-white p-6 rounded-2xl shadow-2xl border-4 border-primary/30"
              >
                {qrDataUrl ? (
                  <img src={qrDataUrl || "/placeholder.svg"} alt="QR Code" className="w-64 h-64" />
                ) : (
                  <div className="w-64 h-64 flex items-center justify-center">
                    <p className="text-muted-foreground text-center">Enter data to generate QR code</p>
                  </div>
                )}
              </motion.div>

              {/* Hidden canvas for download */}
              <canvas ref={canvasRef} className="hidden" />
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex gap-4"
        >
          <MovingButton onClick={generateQRCode} className="flex-1" borderRadius="0.75rem">
            <Sparkles className="w-5 h-5 mr-2" />
            <span className="font-semibold">Regenerate QR Code</span>
          </MovingButton>
          <MovingButton onClick={handleDownload} className="flex-1" borderRadius="0.75rem">
            <Download className="w-5 h-5 mr-2" />
            <span className="font-semibold">Download PNG</span>
          </MovingButton>
        </motion.div>
      </div>
    </Card>
  )
}
