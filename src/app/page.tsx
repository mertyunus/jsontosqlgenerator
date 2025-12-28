"use client"

import { useState } from "react"
import Header from "@/components/header"
import JsonInput from "@/components/json-input"
import ResultTabs from "@/components/result-tabs"
import { generateSQL } from "@/lib/sql-generator"

interface SqlResult {
  createTable: string;
  insertStatements: string;
  data: any[];
  analysis: any;
}

export default function Home() {
  const [jsonInput, setJsonInput] = useState("")
  const [tableName, setTableName] = useState("users")
  const [results, setResults] = useState<SqlResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGenerate = async () => {
    setError("")
    setResults(null)
    setLoading(true)

    try {
      if (!jsonInput.trim()) throw new Error("Please paste JSON data")
      if (!tableName.trim()) throw new Error("Please enter a table name")

      const data = JSON.parse(jsonInput)
      if (!Array.isArray(data)) throw new Error("JSON must be an array of objects")

      const generated = generateSQL(data, tableName)
      setResults(generated)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON format")
    } finally {
      setLoading(false)
    }
  }

  const fullSqlContent = results 
    ? `${results.createTable}\n\n${results.insertStatements}` 
    : null

  return (
    <div className="min-h-screen bg-background">
      <Header sqlContent={fullSqlContent} /> 

      <main className="flex-1">
        <div className="mx-auto h-screen flex flex-col">
          {error && (
            <div className="mx-6 mt-6 p-4 bg-destructive/10 border border-destructive rounded-lg">
              <p className="text-destructive text-sm font-medium">{error}</p>
            </div>
          )}

          <div className="flex-1 flex gap-6 p-6 overflow-hidden">
            <div className="w-1/2 flex flex-col gap-4">
              <JsonInput
                value={jsonInput}
                onChange={setJsonInput}
                tableName={tableName}
                onTableNameChange={setTableName}
                onGenerate={handleGenerate}
                loading={loading}
              />
            </div>

            <div className="w-1/2 flex flex-col gap-4 overflow-hidden">
              {results ? (
                <ResultTabs results={results} />
              ) : (
                <div className="flex-1 bg-card border border-border rounded-lg p-8 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">Generate SQL from JSON to see results here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}


