"use client"

import type { ReactNode } from "react"
import { MusicPlayerProvider } from "@/hooks/use-music-player"

export function Providers({ children }: { children: ReactNode }) {
  return <MusicPlayerProvider>{children}</MusicPlayerProvider>
}
