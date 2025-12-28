"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Upload, Zap } from "lucide-react"
import { useRef } from "react"

interface JsonInputProps {
  value: string
  onChange: (value: string) => void
  tableName: string
  onTableNameChange: (name: string) => void
  onGenerate: () => void
  loading: boolean
}

export default function JsonInput({
  value,
  onChange,
  tableName,
  onTableNameChange,
  onGenerate,
  loading,
}: JsonInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target?.result as string
        onChange(content)
      }
      reader.readAsText(file)
    }
  }

  return (
    <Card className="flex flex-col h-full bg-card border border-border">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-foreground">JSON Input</h2>
      </div>

      <div className="flex-1 flex flex-col p-4 gap-4 overflow-hidden">
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">Table Name</label>
          <Input
            placeholder="e.g., users"
            value={tableName}
            onChange={(e) => onTableNameChange(e.target.value)}
            className="font-mono text-sm"
          />
        </div>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder='[{"id": 1, "name": "John", "email": "john@example.com"}]'
          className="flex-1 w-full p-3 bg-background border border-border rounded-md font-mono text-sm text-foreground placeholder-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
        />

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="gap-2">
            <Upload className="w-4 h-4" />
            Upload JSON
          </Button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
        </div>

        <Button onClick={onGenerate} disabled={loading} className="gap-2 w-full bg-primary hover:bg-primary/90">
          <Zap className="w-4 h-4" />
          {loading ? "Generating..." : "Generate SQL"}
        </Button>
      </div>
    </Card>
  )
}
