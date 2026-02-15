"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useMusicPlayer } from "@/hooks/use-music-player"
import LyricsModal from "@/components/lyrics-modal"

const musicReleases = [
  {
    id: "1",
    title: "The Name Jesus",
    year: "2021",
    description: "A powerful worship song celebrating the name above all names.",
    image: "/divine-harmony.png",
    audioSrc: "/audio/sample-track.mp3",
    lyrics: `In the name of Jesus
Every knee shall bow
In the name of Jesus
Every tongue confess

That Jesus Christ is Lord
The King of kings and Lord of lords
The Prince of Peace, the Great I Am
The name above all names

When I call upon Your name
Mountains move and chains are broken
When I call upon Your name
Healing flows and hearts are opened

Jesus, Jesus
Your name is power
Your name is healing
Your name is life

Jesus, Jesus
The name above all names`,
    songStory:
      "I wrote 'The Name Jesus' during a particularly challenging time in my life. The power in the name of Jesus became so real to me as I witnessed prayers being answered and lives being transformed simply by calling on His name. This song is a testament to the authority and power in the name of Jesus Christ.",
  },
  {
    id: "2",
    title: "Baba Eshe",
    year: "2021",
    description: "A soulful expression of gratitude to God for His blessings.",
    image: "/joyful-african-gospel.png",
    audioSrc: "/audio/sample-track.mp3",
    lyrics: `Baba Eshe (Father, thank you)
Modupe (I give thanks)
For all You've done for me

From the rising of the sun
To the going down of the same
Your name is worthy to be praised

You've been my strength when I am weak
My hope when I can't see
My joy in times of sorrow

Baba Eshe, Modupe
Baba Eshe, Modupe
For all You've done for me`,
    songStory:
      "Baba Eshe is a song of gratitude sung in Yoruba and English. It came to me during my morning devotion as I reflected on God's faithfulness through my journey from Ghana to the UK. No matter where we are in life, we always have reasons to be thankful.",
  },
  {
    id: "3",
    title: "Upcoming EP",
    year: "Coming Soon",
    description: "Featuring collaborations with renowned ministers of God.",
    image: "/uplifted-voices.png",
    audioSrc: "/audio/sample-track.mp3",
    lyrics: "Coming soon",
    songStory:
      "My upcoming EP represents a new chapter in my musical journey. It features collaborations with ministers I've admired for years and explores themes of worship, revival, and the presence of God. Each song carries a unique message that I believe will resonate with listeners around the world.",
  },
]

export default function Music() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { setCurrentTrack } = useMusicPlayer()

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

  const handlePlay = (release: (typeof musicReleases)[0]) => {
    setCurrentTrack({
      id: release.id,
      title: release.title,
      artist: "Esmond Enoch",
      cover: release.image,
      audioSrc: release.audioSrc,
    })
  }

  return (
    <section id="music" ref={sectionRef} className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-1000 transform",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">Music</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Listen to Esmond Enoch's latest releases and experience the power of worship through his music.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {musicReleases.map((release, index) => (
            <Card
              key={release.id}
              className={cn(
                "group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20",
              )}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={release.image || "/placeholder.svg"}
                  alt={release.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    size="icon"
                    className="h-16 w-16 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg transform translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
                    onClick={() => handlePlay(release)}
                  >
                    <Play size={30} className="ml-1" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-6 bg-white">
                <div className="mb-4">
                  <h3 className="font-heading text-2xl font-bold text-gray-900 mb-1">{release.title}</h3>
                  <p className="text-red-600 font-medium">{release.year}</p>
                </div>

                <p className="text-gray-600 mb-6">{release.description}</p>

                <div className="flex gap-3">
                  <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white" onClick={() => handlePlay(release)}>
                    <Play size={16} className="mr-2" />
                    Listen
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Download size={16} className="mr-2" />
                    Download
                  </Button>
                  {release.lyrics && release.lyrics !== "Coming soon" && (
                    <LyricsModal songTitle={release.title} lyrics={release.lyrics} songStory={release.songStory} />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            size="lg"
            className={cn(
              "bg-red-600 hover:bg-red-700 text-white rounded-full px-8 transition-all duration-300 transform hover:scale-105",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            )}
            style={{ transitionDelay: "600ms" }}
          >
            View All Releases
          </Button>
        </div>
      </div>
    </section>
  )
}
