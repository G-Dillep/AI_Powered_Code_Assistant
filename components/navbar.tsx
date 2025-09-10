"use client"

import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { ApiStatus } from "@/components/api-status"

export function Navbar() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">G</span>
          </div>
          <span className="font-bold text-xl">Gemini Assistant</span>
        </Link>

        
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/playground" className="text-foreground hover:text-primary transition-colors">
            Playground
          </Link>
          <Link href="/docs" className="text-foreground hover:text-primary transition-colors">
            Docs
          </Link>
          <Link href="/settings" className="text-foreground hover:text-primary transition-colors">
            Settings
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ApiStatus />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
