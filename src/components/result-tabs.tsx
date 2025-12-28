"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Copy, Check } from "lucide-react"
import CodeBlock from "./code-block"
import DataPreview from "./data-preview"
import ColumnAnalysis from "./column-analysis"

interface ResultsProps {
  results: {
    createTable: string
    insertStatements: string
    data: any[]
    analysis: any
  }
}

export default function ResultTabs({ results }: ResultsProps) {
  const [activeTab, setActiveTab] = useState("create")
  const [copiedTab, setCopiedTab] = useState<string | null>(null)

  const copyToClipboard = (text: string, tab: string) => {
    navigator.clipboard.writeText(text)
    setCopiedTab(tab)
    setTimeout(() => setCopiedTab(null), 2000)
  }

  const tabs = [
    { id: "create", label: "CREATE TABLE", content: results.createTable },
    { id: "insert", label: "INSERT Scripts", content: results.insertStatements },
    { id: "preview", label: "Data Preview" },
    { id: "analysis", label: "Analysis" },
  ]

  return (
    <Card className="flex flex-col h-full bg-card border border-border overflow-hidden">
      {/* Tabs */}
      <div className="flex gap-1 p-4 border-b border-border bg-background/50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-4">
        {activeTab === "create" && (
          <div className="h-full flex flex-col gap-3">
            <div className="flex justify-end">
              <Button
                size="sm"
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => copyToClipboard(results.createTable, "create")}
              >
                {copiedTab === "create" ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <CodeBlock code={results.createTable} language="sql" />
          </div>
        )}

        {activeTab === "insert" && (
          <div className="h-full flex flex-col gap-3">
            <div className="flex justify-end">
              <Button
                size="sm"
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => copyToClipboard(results.insertStatements, "insert")}
              >
                {copiedTab === "insert" ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <CodeBlock code={results.insertStatements} language="sql" />
          </div>
        )}

        {activeTab === "preview" && <DataPreview data={results.data} />}

        {activeTab === "analysis" && <ColumnAnalysis analysis={results.analysis} />}
      </div>
    </Card>
  )
}
