"use client"

import { useEffect, useRef, useState } from "react"
import { Calendar, MapPin, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { cn } from "@/lib/utils"

const upcomingEvents = [
  {
    id: 1,
    title: "DWELL SECRET PLACE - PSALM 91",
    date: "April 26, 2025",
    time: "5:00 PM",
    location: "ICC LUTON, 81 Arundel Road, LU4 8DY",
    description: "A live recording event featuring Esmond Enoch and special guests.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CleanShot%202025-04-21%20at%2016.38.55-iYXHA8CrouWzEEdln0xDrhfkgdYJjv.png",
    ticketUrl: "https://eventbrite.com",
    featured: true,
  },
  {
    id: 2,
    title: "Worship Experience",
    date: "June 15, 2025",
    time: "6:30 PM",
    location: "Grace Baptist Church, London",
    description: "An intimate evening of worship and praise.",
    image: "/uplifting-gospel-night.png",
    ticketUrl: "#",
    featured: false,
  },
  {
    id: 3,
    title: "EP Launch Concert",
    date: "August 8, 2025",
    time: "7:00 PM",
    location: "Royal Albert Hall, London",
    description: "The official launch of Esmond's debut EP with special guest performances.",
    image: "/vibrant-album-launch.png",
    ticketUrl: "#",
    featured: false,
  },
]

export default function Events() {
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

  // Find the featured event
  const featuredEvent = upcomingEvents.find((event) => event.featured)
  const regularEvents = upcomingEvents.filter((event) => !event.featured)

  return (
    <section id="events" ref={sectionRef} className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-1000 transform",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Join Esmond Enoch at these upcoming events and experience powerful worship and ministry.
          </p>
        </div>

        {featuredEvent && (
          <div
            className={cn(
              "mb-16 transition-all duration-1000 delay-300 transform",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20",
            )}
          >
            <Card className="overflow-hidden border-none shadow-xl">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-full min-h-[300px]">
                  <Image
                    src={featuredEvent.image || "/placeholder.svg"}
                    alt={featuredEvent.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-4">
                    Featured Event
                  </div>
                  <h3 className="font-heading text-3xl font-bold text-gray-900 mb-4">{featuredEvent.title}</h3>
                  <p className="text-gray-600 mb-6">{featuredEvent.description}</p>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-center text-gray-700">
                      <Calendar size={18} className="mr-3 text-red-600" />
                      <span>{featuredEvent.date}</span>
                    </div>

                    <div className="flex items-center text-gray-700">
                      <Clock size={18} className="mr-3 text-red-600" />
                      <span>{featuredEvent.time}</span>
                    </div>

                    <div className="flex items-start text-gray-700">
                      <MapPin size={18} className="mr-3 mt-1 flex-shrink-0 text-red-600" />
                      <span>{featuredEvent.location}</span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 transition-all duration-300 transform hover:scale-105"
                    onClick={() => window.open(featuredEvent.ticketUrl, "_blank")}
                  >
                    Register Now
                    <ExternalLink size={16} className="ml-2" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {regularEvents.map((event, index) => (
            <Card
              key={event.id}
              className={cn(
                "overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20",
              )}
              style={{ transitionDelay: `${(index + 2) * 200}ms` }}
            >
              <div className="relative h-48 w-full">
                <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Calendar size={18} className="mr-2 text-red-600" />
                    <span>{event.date}</span>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <Clock size={18} className="mr-2 text-red-600" />
                    <span>{event.time}</span>
                  </div>

                  <div className="flex items-start text-gray-600">
                    <MapPin size={18} className="mr-2 mt-1 flex-shrink-0 text-red-600" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <Button
                  className="w-full bg-red-600 hover:bg-red-700 text-white transition-all duration-300"
                  onClick={() => window.open(event.ticketUrl, "_blank")}
                >
                  Register Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
