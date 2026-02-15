"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function NewsletterPopup() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    // Check if user has already seen the popup
    const hasSeenPopup = localStorage.getItem("newsletterPopupSeen")

    if (!hasSeenPopup) {
      // Show popup after 10 seconds
      const timer = setTimeout(() => {
        setOpen(true)
      }, 10000)

      return () => clearTimeout(timer)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Simulate API call
    toast({
      title: "Thank you for subscribing!",
      description: "You'll receive a free song download link in your email shortly.",
    })

    // Mark as seen
    localStorage.setItem("newsletterPopupSeen", "true")
    setOpen(false)
  }

  const handleClose = () => {
    localStorage.setItem("newsletterPopupSeen", "true")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Join the Worship Journey</DialogTitle>
          <DialogDescription>
            Subscribe to receive updates on new music releases, upcoming events, and exclusive content.
          </DialogDescription>
        </DialogHeader>

        <div className="relative mt-4 overflow-hidden rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-red-900/30 z-0"></div>
          <div className="relative z-10 p-6">
            <h3 className="text-lg font-medium mb-2">Get a FREE download!</h3>
            <p className="text-sm text-gray-600 mb-4">
              Sign up now and receive a free download of "The Name Jesus" directly to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white"
              />
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                Subscribe & Download
              </Button>
            </form>

            <p className="text-xs text-gray-500 mt-4">
              We respect your privacy and will never share your information. You can unsubscribe at any time.
            </p>
          </div>
        </div>

        <Button variant="ghost" size="icon" onClick={handleClose} className="absolute top-2 right-2">
          <X size={18} />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
