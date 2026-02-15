"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface CountdownTimerProps {
  targetDate: string
  eventName: string
  className?: string
}

export default function CountdownTimer({ targetDate, eventName, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    const target = new Date(targetDate).getTime()

    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const difference = target - now

      if (difference <= 0) {
        setIsExpired(true)
        return
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  if (isExpired) {
    return (
      <div className={cn("text-center py-4", className)}>
        <p className="text-xl font-medium text-red-600">{eventName} is happening now!</p>
      </div>
    )
  }

  return (
    <div className={cn("py-6", className)}>
      <h3 className="text-center text-xl font-medium mb-4">Countdown to {eventName}</h3>
      <div className="flex justify-center gap-4 md:gap-6">
        <div className="flex flex-col items-center">
          <div className="bg-red-600 text-white rounded-lg w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-2xl md:text-3xl font-bold">
            {timeLeft.days}
          </div>
          <span className="text-sm mt-2">Days</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-red-600 text-white rounded-lg w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-2xl md:text-3xl font-bold">
            {timeLeft.hours}
          </div>
          <span className="text-sm mt-2">Hours</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-red-600 text-white rounded-lg w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-2xl md:text-3xl font-bold">
            {timeLeft.minutes}
          </div>
          <span className="text-sm mt-2">Minutes</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-red-600 text-white rounded-lg w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-2xl md:text-3xl font-bold">
            {timeLeft.seconds}
          </div>
          <span className="text-sm mt-2">Seconds</span>
        </div>
      </div>
    </div>
  )
}
