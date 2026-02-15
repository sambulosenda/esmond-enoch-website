"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Biography", href: "/#biography" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Music", href: "/#music" },
  { label: "Contact", href: "/#contact" },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLinkClick = () => setIsMenuOpen(false)

  return (
    <header
      className={cn(
        "fixed w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory/95 backdrop-blur-md py-3"
          : "bg-transparent py-6",
        scrolled && "shadow-[0_1px_0_0_rgba(201,168,76,0.15)]",
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <div className="relative h-20 w-36 md:h-24 md:w-44 flex items-center justify-center">
            {scrolled ? (
              <>
                <Image src="/logo-black.png" alt="Esmond Enoch Ministries" fill className="object-contain" priority />
                <span className="font-display text-2xl font-light text-charcoal absolute opacity-0">Esmond Enoch</span>
              </>
            ) : (
              <>
                <Image src="/logo-white.png" alt="Esmond Enoch Ministries" fill className="object-contain" priority />
                <span className="font-display text-2xl font-light text-white absolute opacity-0">Esmond Enoch</span>
              </>
            )}
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "text-[11px] tracking-[0.2em] uppercase transition-all duration-300",
                scrolled
                  ? "text-warm-gray-500 hover:text-wine"
                  : "text-white/60 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className={cn("md:hidden transition-colors", scrolled ? "text-charcoal" : "text-white")}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden bg-ivory/98 backdrop-blur-lg py-8 px-6 absolute w-full border-t border-gold/10">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-warm-gray-600 hover:text-wine transition-colors py-3 text-xs tracking-[0.2em] uppercase border-b border-warm-gray-100"
                onClick={handleLinkClick}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
