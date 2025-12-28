"use client"

interface DataPreviewProps {
  data: any[]
}

export default function DataPreview({ data }: DataPreviewProps) {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-full text-muted-foreground">No data to preview</div>
  }

  const columns = Object.keys(data[0] || {})
  const displayData = data.slice(0, 20)

  return (
    <div className="h-full overflow-auto">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-background border-b border-border">
          <tr>
            {columns.map((col) => (
              <th key={col} className="px-4 py-2 text-left font-semibold text-foreground whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayData.map((row, idx) => (
            <tr key={idx} className="border-b border-border hover:bg-background/50">
              {columns.map((col) => (
                <td key={`${idx}-${col}`} className="px-4 py-2 text-muted-foreground font-mono text-xs">
                  {typeof row[col] === 'object' && row[col] !== null
                    ? JSON.stringify(row[col])
                    : String(row[col] ?? "-")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > 20 && (
        <div className="p-4 text-center text-xs text-muted-foreground">Showing 20 of {data.length} records</div>
      )}
    </div>
  )
}
