"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { Headphones, Youtube } from "lucide-react"

const streamingPlatforms = [
  {
    id: 1,
    name: "Apple Music",
    icon: "apple",
    url: "https://music.apple.com/us/artist/esmond-enoch/1438039410",
    tagline: "Listen on Apple Music",
  },
  {
    id: 2,
    name: "Spotify",
    icon: "spotify",
    url: "#",
    tagline: "Stream on Spotify",
  },
  {
    id: 3,
    name: "YouTube Music",
    icon: "youtube",
    url: "https://www.youtube.com/@esmondenochofficial5262",
    tagline: "Watch on YouTube",
  },
]

export default function StreamingPlatforms() {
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
      id="music"
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-cream overflow-hidden"
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #C9A84C 0.5px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            Listen
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-light text-charcoal">
            Stream <span className="italic">the Music</span>
          </h2>
          <div className="gold-line w-16 mx-auto mt-8" />
          <p className="max-w-md mx-auto text-warm-gray-500 text-base mt-6 font-light">
            Available on your favorite platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {streamingPlatforms.map((platform, index) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group relative bg-ivory border border-warm-gray-200 hover:border-gold/40 transition-all duration-500 p-10 text-center",
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10",
              )}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                {platform.icon === "apple" ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-10 w-10 fill-current text-charcoal group-hover:text-wine transition-colors duration-300"
                  >
                    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z" />
                  </svg>
                ) : platform.icon === "spotify" ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-10 w-10 fill-current text-charcoal group-hover:text-wine transition-colors duration-300"
                  >
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                ) : (
                  <Youtube
                    size={40}
                    className="text-charcoal group-hover:text-wine transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                )}
              </div>

              <h3 className="font-display text-xl text-charcoal mb-2">
                {platform.name}
              </h3>
              <p className="text-warm-gray-400 text-sm font-light mb-6">
                {platform.tagline}
              </p>

              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-wine group-hover:text-wine-light transition-colors duration-300">
                <Headphones size={14} />
                Listen Now
              </span>

              {/* Corner accent on hover */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold/0 group-hover:border-gold/30 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold/0 group-hover:border-gold/30 transition-all duration-500" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
