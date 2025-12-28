"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Download, Moon, Sun, Check } from "lucide-react"

interface HeaderProps {
  sqlContent: string | null
}

export default function Header({ sqlContent }: HeaderProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [mounted, setMounted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = (localStorage.getItem("theme") as "dark" | "light") || "dark"
    setTheme(savedTheme)
    document.documentElement.classList.toggle("dark", savedTheme === "dark")
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const handleCopy = async () => {
    if (!sqlContent) return
    try {
      await navigator.clipboard.writeText(sqlContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000) 
    } catch (err) {
      console.error("Copy failed", err)
    }
  }

  const handleDownload = () => {
    if (!sqlContent) return
    const blob = new Blob([sqlContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    
    const a = document.createElement("a")
    a.href = url
    a.download = "migration_script.sql"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!mounted) return null

  return (
    <header className="border-b border-border bg-card">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-foreground">JSON to SQL Generator</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Convert JSON into SQL Table & Insert scripts instantly
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={toggleTheme} className="gap-2 bg-transparent">
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4" />
                Light
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                Dark
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 bg-transparent"
            onClick={handleCopy}
            disabled={!sqlContent} 
          >
            {copied ? (
               <>
                 <Check className="w-4 h-4 text-green-500" />
                 Copied
               </>
            ) : (
               <>
                 <Copy className="w-4 h-4" />
                 Copy All
               </>
            )}
          </Button>

          <Button 
            variant="default" 
            size="sm" 
            className="gap-2"
            onClick={handleDownload}
            disabled={!sqlContent} 
          >
            <Download className="w-4 h-4" />
            Download SQL
          </Button>
        </div>
      </div>
    </header>
  )
}