"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

const ministryImages = [
  {
    id: 1,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-215.JPEG.png-K4cteBXtaQK917a34mmm4a9x5Mtn6N.jpeg",
    alt: "Esmond Enoch leading worship on stage",
    caption: "Ministering in the Presence",
    description:
      "Esmond Enoch leading a powerful worship experience with fellow ministers.",
  },
  {
    id: 2,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-237.png-5kf9LJLWlStOZf72XE4rYXcs82R4uD.jpeg",
    alt: "Audience engaged in worship",
    caption: "Lives Being Transformed",
    description:
      "Worshippers experiencing the presence of God during an Esmond Enoch ministry event.",
  },
]

export default function MinistryGallery() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-charcoal text-white overflow-hidden"
    >
      {/* Warm radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(107,29,42,0.6), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold/60 mb-4">
            Ministry
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-light">
            Worship <span className="italic">Experience</span>
          </h2>
          <div className="gold-line w-16 mx-auto mt-8" />
          <p className="max-w-xl mx-auto text-warm-gray-400 text-base mt-6 font-light">
            Experience the powerful atmosphere of worship and encounter through
            Esmond Enoch&apos;s ministry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {ministryImages.map((image, index) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <div
                  className={cn(
                    "group relative overflow-hidden cursor-pointer transition-all duration-1000",
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12",
                  )}
                  style={{ transitionDelay: `${index * 200 + 300}ms` }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-warm-black/80 via-warm-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                    {/* Gold border on hover */}
                    <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/20 transition-all duration-500" />

                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="font-display text-2xl md:text-3xl italic text-white mb-2">
                        {image.caption}
                      </h3>
                      <p className="text-sm text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-light">
                        {image.description}
                      </p>
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
                <div className="relative w-full aspect-video">
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-contain"
                    sizes="90vw"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  )
}
