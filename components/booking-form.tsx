"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export default function BookingForm() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date | undefined>(undefined)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    location: "",
    details: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    setTimeout(() => {
      toast({
        title: "Booking request submitted",
        description:
          "Thank you for your interest. We'll get back to you within 48 hours.",
      })

      setOpen(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        location: "",
        details: "",
      })
      setDate(undefined)
    }, 1000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-wine hover:bg-wine-light text-white rounded-none px-10 py-6 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-lg hover:shadow-wine/20">
          Book for an Event
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-auto border-warm-gray-200">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-light">
            Book Esmond <span className="italic">Enoch</span>
          </DialogTitle>
          <DialogDescription className="text-warm-gray-500 font-light">
            Fill out the form below to request a booking for your event.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2"
              >
                Your Name
              </label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="rounded-none border-warm-gray-200 focus:border-gold/40"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2"
              >
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="rounded-none border-warm-gray-200 focus:border-gold/40"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2"
              >
                Phone Number
              </label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="rounded-none border-warm-gray-200 focus:border-gold/40"
              />
            </div>

            <div>
              <label
                htmlFor="eventType"
                className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2"
              >
                Event Type
              </label>
              <Select
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, eventType: value }))
                }
              >
                <SelectTrigger className="rounded-none border-warm-gray-200">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="worship">Worship Night</SelectItem>
                  <SelectItem value="concert">Concert</SelectItem>
                  <SelectItem value="church">Church Service</SelectItem>
                  <SelectItem value="conference">Conference</SelectItem>
                  <SelectItem value="private">Private Event</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2">
                Event Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal rounded-none border-warm-gray-200",
                      !date && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Select a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <label
                htmlFor="location"
                className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2"
              >
                Event Location
              </label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="rounded-none border-warm-gray-200 focus:border-gold/40"
              />
            </div>

            <div>
              <label
                htmlFor="details"
                className="block text-[11px] tracking-[0.15em] uppercase text-warm-gray-500 mb-2"
              >
                Event Details
              </label>
              <Textarea
                id="details"
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows={4}
                placeholder="Additional details about your event"
                className="rounded-none border-warm-gray-200 focus:border-gold/40"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-wine hover:bg-wine-light text-white rounded-none h-12 text-[11px] tracking-[0.2em] uppercase transition-all duration-300"
          >
            Submit Booking Request
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
