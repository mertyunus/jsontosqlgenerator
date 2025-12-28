"use client"

interface ColumnAnalysisProps {
  analysis: {
    columns: Array<{
      name: string
      type: string
      nullable: boolean
    }>
  }
}

export default function ColumnAnalysis({ analysis }: ColumnAnalysisProps) {
  return (
    <div className="h-full overflow-auto space-y-4">
      <div className="space-y-2">
        {analysis.columns.map((col) => (
          <div
            key={col.name}
            className="flex items-center justify-between p-3 bg-background border border-border rounded-md"
          >
            <div>
              <p className="font-mono text-sm font-semibold text-foreground">{col.name}</p>
              <p className="text-xs text-muted-foreground">{col.type}</p>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">
              {col.nullable ? "Nullable" : "Required"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
