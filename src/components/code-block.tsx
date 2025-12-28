"use client"

interface CodeBlockProps {
  code: string
  language: string
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  return (
    <pre className="flex-1 w-full p-4 bg-background border border-border rounded-md overflow-auto font-mono text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words">
      <code>{code}</code>
    </pre>
  )
}
