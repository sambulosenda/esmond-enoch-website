import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-warm-black text-warm-gray-400">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <h2 className="font-display text-3xl font-light text-white mb-1">
              Esmond <span className="italic">Enoch</span>
            </h2>
            <p className="text-[11px] tracking-[0.25em] uppercase text-gold/50 mb-6">
              Ministries
            </p>
            <p className="text-sm font-light leading-relaxed max-w-sm mb-8">
              A passionate gospel musician from Ghana, now based in the United
              Kingdom, dedicated to spreading the message of God through music.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="h-9 w-9 border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all duration-300"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.facebook.com/esmond.enoch"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all duration-300"
              >
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.youtube.com/@esmondenochofficial5262"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 border border-white/10 flex items-center justify-center hover:border-gold/30 hover:text-gold transition-all duration-300"
              >
                <Youtube className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray-500 mb-6">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { label: "Biography", href: "/#biography" },
                { label: "Gallery", href: "/#gallery" },
                { label: "Music", href: "/#music" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300 font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray-500 mb-6">
              Stay Updated
            </p>
            <p className="text-sm font-light mb-6">
              Subscribe to get updates on new releases and upcoming events.
            </p>
            <form className="flex gap-0">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-warm-gray-600 text-sm focus:outline-none focus:border-gold/30 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-wine text-white text-[10px] tracking-[0.2em] uppercase hover:bg-wine-light transition-colors duration-300"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-warm-gray-600">
            &copy; {currentYear} Esmond Enoch Ministries
          </p>
          <div className="gold-line w-16 md:hidden" />
        </div>
      </div>
    </footer>
  )
}
