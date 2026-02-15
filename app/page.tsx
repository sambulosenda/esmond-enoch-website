import Hero from "@/components/hero"
import Biography from "@/components/biography"
import Contact from "@/components/contact"
import ScrollToTop from "@/components/scroll-to-top"
import BookingForm from "@/components/booking-form"
import MinistryGallery from "@/components/ministry-gallery"
import StreamingPlatforms from "@/components/streaming-platforms"
import PastEventsGallery from "@/components/past-events-gallery"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Biography />
      <MinistryGallery />
      <PastEventsGallery />
      <StreamingPlatforms />

      {/* Booking Section */}
      <div className="relative py-24 md:py-32 bg-ivory overflow-hidden">
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #C9A84C 0.5px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="container mx-auto px-6 text-center relative z-10">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            Bookings
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-light text-charcoal mb-6">
            Book Esmond for <span className="italic">Your Event</span>
          </h2>
          <div className="gold-line w-16 mx-auto mb-8" />
          <p className="max-w-lg mx-auto text-warm-gray-500 text-base mb-10 font-light">
            Interested in having Esmond minister at your church, conference, or
            special event?
          </p>
          <BookingForm />
        </div>
      </div>

      <Contact />
      <ScrollToTop />
    </div>
  )
}
