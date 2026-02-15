"use client"

import { useState, useEffect, useRef } from "react"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import Image from "next/image"
import { useMusicPlayer } from "@/hooks/use-music-player"
import { cn } from "@/lib/utils"

export default function MusicPlayer() {
  const { currentTrack, isPlaying, togglePlayPause, nextTrack, previousTrack } = useMusicPlayer()

  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [isMinimized, setIsMinimized] = useState(true)

  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
  }, [isMuted])

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime
      const duration = audioRef.current.duration
      setCurrentTime(current)
      setDuration(duration)
      setProgress((current / duration) * 100)
    }
  }

  const handleProgressChange = (value: number[]) => {
    if (audioRef.current && duration) {
      const newTime = (value[0] / 100) * duration
      audioRef.current.currentTime = newTime
      setProgress(value[0])
    }
  }

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0])
    if (value[0] === 0) {
      setIsMuted(true)
    } else {
      setIsMuted(false)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"

    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  if (!currentTrack) return null

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg z-40 transition-all duration-500 transform",
        isMinimized ? "h-16" : "h-24 md:h-20",
      )}
    >
      <div className="container mx-auto px-4 h-full">
        <div className="flex items-center h-16 justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="relative h-10 w-10 rounded-md overflow-hidden flex-shrink-0">
              <Image
                src={currentTrack.cover || "/placeholder.svg"}
                alt={currentTrack.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-gray-900 truncate">{currentTrack.title}</p>
              <p className="text-sm text-gray-500 truncate">{currentTrack.artist}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-700" onClick={previousTrack}>
              <SkipBack size={18} />
            </Button>

            <Button
              size="icon"
              className={cn(
                "h-10 w-10 rounded-full",
                isPlaying ? "bg-red-600 hover:bg-red-700" : "bg-gray-900 hover:bg-gray-800",
              )}
              onClick={togglePlayPause}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
            </Button>

            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-700" onClick={nextTrack}>
              <SkipForward size={18} />
            </Button>

            <div className="hidden md:flex items-center gap-2 w-32">
              <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-700" onClick={toggleMute}>
                {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </Button>

              <Slider
                value={[isMuted ? 0 : volume]}
                max={100}
                step={1}
                onValueChange={handleVolumeChange}
                className="w-20"
              />
            </div>

            <Button
              size="sm"
              variant="ghost"
              className="text-gray-700 h-8 px-2"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? "Expand" : "Minimize"}
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <div className="pb-4">
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-500 w-10 text-right">{formatTime(currentTime)}</span>
              <Slider value={[progress]} max={100} step={0.1} onValueChange={handleProgressChange} className="flex-1" />
              <span className="text-xs text-gray-500 w-10">{formatTime(duration)}</span>
            </div>
          </div>
        )}
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
        onLoadedMetadata={handleTimeUpdate}
      />
    </div>
  )
}
