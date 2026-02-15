"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog"
import { useMediaQuery } from "@/hooks/use-media-query"

const eventImages = [
  {
    id: 1,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-122.png-wR45cV7WVAhoRI1q9i7j5Xes5v5LNT.jpeg",
    alt: "Esmond Enoch ministering at DWELL SECRET PLACE",
    caption: "Worship in Spirit and Truth",
    isPortrait: true,
  },
  {
    id: 2,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-268.png-MYaILdU53fyic4hpB8ZKV3phJ8FkI4.jpeg",
    alt: "Moment of prayer at DWELL SECRET PLACE",
    caption: "The Secret Place of Prayer",
    isPortrait: false,
  },
  {
    id: 3,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-75.png-qvTPbQUCHGwir7yelQg9NmDF4qTZBO.jpeg",
    alt: "Congregation worshipping at DWELL SECRET PLACE",
    caption: "Hearts Lifted in Worship",
    isPortrait: false,
  },
  {
    id: 4,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-237.png-O4WSymrhHjWde0UI81OOrUqy5cpOow.jpeg",
    alt: "Audience engaged in worship at DWELL SECRET PLACE",
    caption: "Experiencing God's Presence",
    isPortrait: false,
  },
  {
    id: 5,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-80.JPEG.png-0Ivn9rsIgUWeGIyLDeVLU9lB6FtJOL.jpeg",
    alt: "Young worshipper at DWELL SECRET PLACE",
    caption: "The Next Generation",
    isPortrait: true,
  },
  {
    id: 6,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esmond%20Minitries-259.png-JTCYNoBzZfwrHI7RmLc6XN9JagpTsY.jpeg",
    alt: "Fellowship moment at DWELL SECRET PLACE",
    caption: "Community in Christ",
    isPortrait: false,
  },
]

export default function PastEventsGallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useMediaQuery("(max-width: 768px)")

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

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? eventImages.length - 1 : prev - 1,
    )
  }

  const handleNextLightbox = () => {
    setLightboxIndex((prev) =>
      prev === eventImages.length - 1 ? 0 : prev + 1,
    )
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-warm-black text-white overflow-hidden"
    >
      {/* Subtle radial warmth */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.3), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={cn(
            "text-center mb-12 md:mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold/60 mb-4">
            Live Recording
          </p>
          <h2 className="font-display text-4xl md:text-7xl font-light">
            Dwell <span className="italic">Secret Place</span>
          </h2>
          <div className="gold-line w-16 mx-auto mt-8" />
          <p className="max-w-xl mx-auto text-warm-gray-400 text-base mt-6 font-light">
            Relive the powerful moments from our recent live recording event
          </p>
        </div>

        {/* Grid Gallery */}
        <div
          className={cn(
            "grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 transition-all duration-1000 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          {eventImages.map((image, index) => (
            <div
              key={image.id}
              className={cn(
                "relative cursor-pointer overflow-hidden transition-all duration-500 group",
                image.isPortrait ? "row-span-2" : "col-span-1",
              )}
              style={{
                aspectRatio: image.isPortrait ? "2/3" : "3/2",
              }}
              onClick={() => openLightbox(index)}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-warm-black/80 via-warm-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6">
                <h3 className="text-white font-display text-lg md:text-xl italic">
                  {image.caption}
                </h3>
              </div>
              {/* Subtle gold border on hover */}
              <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/15 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Event info */}
        <div
          className={cn(
            "mt-14 text-center transition-all duration-1000 delay-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <p className="font-display text-2xl md:text-3xl italic text-white/80 mb-3">
            Psalm 91
          </p>
          <p className="text-warm-gray-500 text-sm mb-8">
            A live recording event &mdash; April 26, 2025
          </p>
          <div className="gold-line w-24 mx-auto mb-8" />
          <p className="max-w-2xl mx-auto text-warm-gray-400 text-sm md:text-base font-light leading-relaxed">
            Thank you to everyone who attended and made this event a powerful
            time of worship and encounter. Special thanks to our guests Kofi
            Owusu Peprah, Yaw Boadu Jnr., Min Sarah, and Inspirational Cherubs.
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-warm-black/95 border-none">
          <div className="relative w-full h-[85vh] flex items-center justify-center">
            <Image
              src={eventImages[lightboxIndex]?.src || "/placeholder.svg"}
              alt={eventImages[lightboxIndex]?.alt || "Gallery image"}
              fill
              className="object-contain"
              sizes="95vw"
              priority
            />

            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-white/60 text-sm font-display italic px-4">
                {eventImages[lightboxIndex]?.alt}
              </p>
              <div className="flex justify-center mt-3 gap-2">
                {eventImages.map((_, idx) => (
                  <button
                    key={idx}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      idx === lightboxIndex
                        ? "bg-gold w-6"
                        : "bg-white/30 w-1.5",
                    )}
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Go to image ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevLightbox}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-none bg-warm-black/50 border-white/10 text-white hover:border-gold/30 hover:bg-warm-black/70"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={handleNextLightbox}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-none bg-warm-black/50 border-white/10 text-white hover:border-gold/30 hover:bg-warm-black/70"
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </Button>

            <DialogClose className="absolute top-2 right-2 h-10 w-10 rounded-none bg-warm-black/50 flex items-center justify-center text-white hover:bg-warm-black/70 transition-colors border border-white/10">
              <X size={18} />
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
