"use client"

import { useState } from "react"
import { Share2, Facebook, Twitter, Linkedin, Link2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface SocialShareProps {
  title?: string
  className?: string
}

export default function SocialShare({
  title = "Esmond Enoch - Gospel Musician & Minister",
  className,
}: SocialShareProps) {
  const [copied, setCopied] = useState(false)

  const url = typeof window !== "undefined" ? window.location.href : ""

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn("flex items-center", className)}>
      <span className="mr-2 text-sm font-medium">Share:</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
            <Share2 size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild>
            <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center">
              <Facebook size={16} className="mr-2 text-blue-600" />
              Facebook
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center">
              <Twitter size={16} className="mr-2 text-blue-400" />
              Twitter
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center">
              <Linkedin size={16} className="mr-2 text-blue-700" />
              LinkedIn
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={copyToClipboard} className="flex items-center">
            {copied ? (
              <>
                <Check size={16} className="mr-2 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Link2 size={16} className="mr-2 text-gray-600" />
                Copy Link
              </>
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
