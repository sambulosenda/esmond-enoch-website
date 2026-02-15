"use client"

import { useEffect, useRef, useState } from "react"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    quote:
      "Esmond's music has touched my heart in ways I cannot explain. His worship leads you straight to the throne of God.",
    author: "Pastor James Wilson",
    role: "Senior Pastor, Grace Church",
    image: "/community-leader.png",
  },
  {
    id: 2,
    quote:
      "Working with Esmond on our church choir was a blessing. His dedication to excellence and heart for worship is unmatched.",
    author: "Sarah Johnson",
    role: "Worship Leader",
    image: "/uplifting-melody.png",
  },
  {
    id: 3,
    quote:
      "The anointing on Esmond's ministry is evident. His music has been instrumental in our church's worship experience.",
    author: "Rev. Michael Osei",
    role: "ICC House of Prayer",
    image: "/community-leader.png",
  },
  {
    id: 4,
    quote:
      "I've had the privilege of collaborating with Esmond, and his passion for authentic worship is truly inspiring. His music carries a powerful anointing.",
    author: "David Mensah",
    role: "Gospel Artist",
    image: "/uplifting-gospel-choir.png",
  },
  {
    id: 5,
    quote:
      "Esmond's ministry at our youth conference created an atmosphere where many young people encountered God in a fresh way. His heart for worship is genuine.",
    author: "Rebecca Owusu",
    role: "Youth Ministry Director",
    image: "/diverse-youth-group-leader.png",
  },
]

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (autoplay) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length)
      }, 5000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [autoplay])

  const handlePrev = () => {
    setAutoplay(false)
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setAutoplay(false)
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-1000 transform",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">Testimonials</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Hear what others have to say about Esmond Enoch's ministry and music.
          </p>
        </div>

        <div
          className={cn(
            "relative max-w-4xl mx-auto transition-all duration-1000 delay-300",
            isVisible ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 relative">
                    <Quote className="absolute top-6 right-6 h-12 w-12 text-red-100" />

                    <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                      <div className="relative h-20 w-20 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.author}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <p className="text-gray-700 text-lg md:text-xl italic mb-6 relative z-10">
                          "{testimonial.quote}"
                        </p>

                        <div>
                          <p className="font-bold text-gray-900 text-lg">{testimonial.author}</p>
                          <p className="text-red-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === activeIndex ? "w-8 bg-red-600" : "w-2 bg-gray-300",
                )}
                onClick={() => {
                  setAutoplay(false)
                  setActiveIndex(index)
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full h-10 w-10 bg-white/80 backdrop-blur-sm border-gray-200 shadow-md hidden md:flex"
            onClick={handlePrev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full h-10 w-10 bg-white/80 backdrop-blur-sm border-gray-200 shadow-md hidden md:flex"
            onClick={handleNext}
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
    </section>
  )
}
