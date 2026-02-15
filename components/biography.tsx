"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Biography() {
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
      id="biography"
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-ivory overflow-hidden"
    >
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #6B1D2A 0.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-6">
        {/* Section header */}
        <div
          className={cn(
            "text-center mb-20 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            The Journey
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-light text-charcoal">
            Faith & <span className="italic">Music</span>
          </h2>
          <div className="gold-line w-16 mx-auto mt-8" />
        </div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Image column */}
          <div
            className={cn(
              "md:col-span-5 transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            <div className="relative">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CleanShot%202025-04-21%20at%2016.39.15-tLmanyAPO76aGUS7D0sa9E2RmCppJo.png"
                  alt="Esmond Enoch"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 42vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
              </div>
              {/* Gold frame accent */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-gold/25 -z-10" />
            </div>
          </div>

          {/* Text column */}
          <div
            className={cn(
              "md:col-span-7 transition-all duration-1000 delay-500",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            {/* Pull quote */}
            <blockquote className="font-display text-2xl md:text-3xl italic text-wine/70 leading-relaxed mb-10 pl-6 border-l border-gold/40">
              &ldquo;He recognized his mission and purpose at the young age of
              eight and fully embraced music by the age of twelve.&rdquo;
            </blockquote>

            <div className="space-y-5 text-warm-gray-500 text-base md:text-lg leading-relaxed font-light">
              <p>
                Esmond Enoch is a passionate gospel musician from Ghana, now
                based in the United Kingdom. Born into a musical family, his
                gift was evident from childhood, leading him to fully embrace
                music ministry as a teenager.
              </p>

              <p>
                His musical journey began during his time at Swedru Senior High
                School, where he served as the Music Director for the campus
                group &ldquo;Trumpet of Christ.&rdquo; This early leadership
                role set the foundation for his future ministry.
              </p>

              <p>
                After earning a degree in Business Administration from Ghana
                Baptist University, Esmond continued to develop his talents
                while helping churches build their choirs. He became an
                assistant music director at Grace Baptist Church in Kumasi,
                leading the &ldquo;Royal Pearls&rdquo; singing group.
              </p>

              <p>
                Now studying International Banking and Finance at the University
                of Bedfordshire, Esmond has released two singles:{" "}
                <span className="text-wine font-normal">
                  &ldquo;THE NAME JESUS&rdquo;
                </span>{" "}
                and{" "}
                <span className="text-wine font-normal">
                  &ldquo;BABA ESHE.&rdquo;
                </span>{" "}
                He is currently working on his debut EP with collaborations from
                renowned ministers of God.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="gold-line flex-1 max-w-[60px]" />
              <Link
                href="/#contact"
                className="text-[11px] tracking-[0.2em] uppercase text-wine hover:text-wine-light transition-colors"
              >
                Get in Touch &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
