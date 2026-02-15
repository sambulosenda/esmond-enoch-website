"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

export default function UpcomingEvent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="upcoming-event" className="py-16 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "text-center mb-10 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Upcoming Event</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div
          className={cn(
            "bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-2xl transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-full min-h-[300px] overflow-hidden">
              <Image
                src="/dwell-event.png"
                alt="DWELL SECRET PLACE - PSALM 91"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
              <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Featured Event
              </div>
            </div>

            <div className="p-8 md:p-10">
              <h3 className="font-heading text-3xl font-bold mb-4">DWELL SECRET PLACE - PSALM 91</h3>
              <p className="text-gray-300 mb-4">
                A special live recording event presented by Esmond Enoch Ministries in collaboration with ICC House of
                Prayer-Luton.
              </p>

              <div className="mb-6">
                <h4 className="text-xl font-medium mb-2">Special Guests:</h4>
                <ul className="space-y-1 text-gray-300">
                  <li>• Kofi Owusu Peprah</li>
                  <li>• Yaw Boadu Jnr.</li>
                  <li>• Min Sarah</li>
                  <li>• Inspirational Cherubs</li>
                </ul>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-300">
                  <Calendar className="h-5 w-5 text-red-500 mr-3" />
                  <span>April 26, 2025</span>
                </div>

                <div className="flex items-center text-gray-300">
                  <Clock className="h-5 w-5 text-red-500 mr-3" />
                  <span>5:00 PM</span>
                </div>

                <div className="flex items-start text-gray-300">
                  <MapPin className="h-5 w-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <span>ICC LUTON, 81 Arundel Road, LU4 8DY</span>
                </div>
              </div>

              <Button
                className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6 transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open("https://www.eventbrite.com", "_blank")}
              >
                Register on Eventbrite
                <ExternalLink size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
