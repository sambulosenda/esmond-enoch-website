"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-122.png-wR45cV7WVAhoRI1q9i7j5Xes5v5LNT.jpeg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${scrollY * 0.35}px)`,
          filter: "brightness(0.22) saturate(0.7) sepia(0.2)",
        }}
      />

      {/* Warm overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-warm-black/70 via-transparent to-warm-black/90 z-[1]" />
      <div
        className="absolute inset-0 z-[2] opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(107,29,42,0.4), transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 py-20">
        <div className="max-w-4xl mx-auto">
          <div
            className={cn(
              "flex flex-col items-center transition-all duration-[1.2s] ease-out",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            {/* Logo */}
            <div className="relative h-28 w-28 mx-auto mb-10 hidden md:flex items-center justify-center opacity-70">
              <Image
                src="/logo-white.png"
                alt="Esmond Enoch Ministries"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="pt-16 md:pt-0" />

            {/* Eyebrow */}
            <p
              className={cn(
                "text-[11px] md:text-xs tracking-[0.35em] uppercase text-gold/70 mb-8 transition-all duration-[1.4s] delay-200",
                isLoaded ? "opacity-100" : "opacity-0",
              )}
            >
              Gospel Musician & Minister
            </p>

            {/* Name */}
            <h1 className="font-display text-[3.5rem] md:text-8xl lg:text-9xl font-light text-white mb-8 tracking-tight text-center leading-[0.9]">
              Esmond
              <br />
              <span className="italic">Enoch</span>
            </h1>

            {/* Gold line */}
            <div
              className={cn(
                "gold-line w-20 mx-auto mb-8 transition-all duration-1000 delay-500",
                isLoaded ? "opacity-100" : "opacity-0",
              )}
            />

            {/* Tagline */}
            <p
              className={cn(
                "font-display text-lg md:text-2xl italic text-white/50 mb-16 text-center max-w-lg transition-all duration-[1.4s] delay-700",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
              )}
            >
              &ldquo;Bringing the message of God through powerful worship&rdquo;
            </p>

            {/* CTAs */}
            <div
              className={cn(
                "flex flex-col sm:flex-row gap-4 mb-16 transition-all duration-[1.4s] delay-[900ms]",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
              )}
            >
              <Link href="/#biography">
                <Button
                  size="lg"
                  className="bg-wine hover:bg-wine-light text-white rounded-none px-10 py-6 text-[11px] tracking-[0.2em] uppercase font-sans transition-all duration-300 hover:shadow-lg hover:shadow-wine/20"
                >
                  Discover More
                </Button>
              </Link>
              <Link href="/#gallery">
                <Button
                  size="lg"
                  variant="outline"
                  className="border border-white/15 bg-transparent text-white hover:bg-white/5 hover:border-gold/30 rounded-none px-10 py-6 text-[11px] tracking-[0.2em] uppercase font-sans transition-all duration-300"
                >
                  View Gallery
                </Button>
              </Link>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className={cn(
              "absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-all duration-1000 delay-[1.2s]",
              isLoaded ? "opacity-100" : "opacity-0",
            )}
          >
            <span className="text-[9px] tracking-[0.35em] uppercase text-white/30">
              Scroll
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
