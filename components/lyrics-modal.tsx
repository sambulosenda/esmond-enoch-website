"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FileText } from "lucide-react"

interface LyricsModalProps {
  songTitle: string
  lyrics: string
  songStory?: string
}

export default function LyricsModal({ songTitle, lyrics, songStory }: LyricsModalProps) {
  const [open, setOpen] = useState(false)

  const formattedLyrics = lyrics.split("\n").map((line, index) => (
    <p key={index} className={line.trim() === "" ? "h-4" : ""}>
      {line}
    </p>
  ))

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1">
          <FileText size={16} />
          Lyrics
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{songTitle}</DialogTitle>
          <DialogDescription>Lyrics and song story</DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6">
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-lg font-medium mb-3">Lyrics</h3>
            <div className="text-gray-700 whitespace-pre-line leading-relaxed">{formattedLyrics}</div>
          </div>

          {songStory && (
            <div>
              <h3 className="text-lg font-medium mb-2">The Story Behind the Song</h3>
              <p className="text-gray-700">{songStory}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
