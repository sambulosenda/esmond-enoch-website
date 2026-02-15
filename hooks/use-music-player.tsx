"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Track = {
  id: string
  title: string
  artist: string
  cover: string
  audioSrc: string
}

type MusicPlayerContextType = {
  currentTrack: Track | null
  isPlaying: boolean
  setCurrentTrack: (track: Track) => void
  togglePlayPause: () => void
  nextTrack: () => void
  previousTrack: () => void
}

const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(undefined)

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlayPause = () => {
    if (currentTrack) {
      setIsPlaying(!isPlaying)
    }
  }

  const nextTrack = () => {
    // In a real app, you would implement logic to play the next track
    console.log("Next track")
  }

  const previousTrack = () => {
    // In a real app, you would implement logic to play the previous track
    console.log("Previous track")
  }

  return (
    <MusicPlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        setCurrentTrack: (track) => {
          setCurrentTrack(track)
          setIsPlaying(true)
        },
        togglePlayPause,
        nextTrack,
        previousTrack,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  )
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext)
  if (context === undefined) {
    throw new Error("useMusicPlayer must be used within a MusicPlayerProvider")
  }
  return context
}
