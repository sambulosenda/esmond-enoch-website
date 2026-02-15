"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Message Sent",
      description:
        "Thank you for reaching out. We'll get back to you soon.",
      duration: 5000,
    })

    setFormData({ name: "", email: "", subject: "", message: "" })
    setIsSubmitting(false)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-charcoal text-white overflow-hidden"
    >
      {/* Warm glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.3), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={cn(
            "text-center mb-20 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold/60 mb-4">
            Connect
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-light">
            Get in <span className="italic">Touch</span>
          </h2>
          <div className="gold-line w-16 mx-auto mt-8" />
          <p className="max-w-md mx-auto text-warm-gray-400 text-base mt-6 font-light">
            For bookings, collaborations, or any inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact info */}
          <div
            className={cn(
              "transition-all duration-1000 delay-300",
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12",
            )}
          >
            <h3 className="font-display text-2xl italic text-white/80 mb-10">
              Contact Information
            </h3>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 w-4 text-gold" />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray-400 mb-1">
                    Email
                  </p>
                  <p className="text-white/80">contact@esmondenoch.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 text-gold" />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray-400 mb-1">
                    Phone
                  </p>
                  <p className="text-white/80">+44 123 456 7890</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 text-gold" />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray-400 mb-1">
                    Location
                  </p>
                  <p className="text-white/80">Luton, United Kingdom</p>
                </div>
              </div>
            </div>

            <div className="mt-14">
              <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray-400 mb-6">
                Follow
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="h-10 w-10 border border-white/10 flex items-center justify-center hover:border-gold/40 hover:text-gold transition-all duration-300 text-white/60"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.facebook.com/esmond.enoch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 border border-white/10 flex items-center justify-center hover:border-gold/40 hover:text-gold transition-all duration-300 text-white/60"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://www.youtube.com/@esmondenochofficial5262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 border border-white/10 flex items-center justify-center hover:border-gold/40 hover:text-gold transition-all duration-300 text-white/60"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div
            className={cn(
              "transition-all duration-1000 delay-500",
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12",
            )}
          >
            <h3 className="font-display text-2xl italic text-white/80 mb-10">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-warm-gray-500 rounded-none h-12 focus:border-gold/40 transition-colors"
              />

              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-warm-gray-500 rounded-none h-12 focus:border-gold/40 transition-colors"
              />

              <Input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-warm-gray-500 rounded-none h-12 focus:border-gold/40 transition-colors"
              />

              <Textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-warm-gray-500 rounded-none min-h-[140px] focus:border-gold/40 transition-colors"
              />

              <Button
                type="submit"
                className="w-full bg-wine hover:bg-wine-light text-white rounded-none h-12 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-lg hover:shadow-wine/20"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
