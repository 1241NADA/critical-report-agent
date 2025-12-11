"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bus } from "lucide-react"

interface TransportLine {
  line: string
  status: "ok" | "retard" | "fermé"
  nextDepartures: string[]
}

export default function TransportCard() {
  const [lines, setLines] = useState<TransportLine[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTransport = async () => {
      try {
        setLoading(true)
        const response = await fetch("http://localhost:9999/gateway/transport/status")
        if (!response.ok) throw new Error("Failed to fetch transport")
        const data = await response.json()
        setLines(
          data.lines || [
            { line: "Ligne 1", status: "ok", nextDepartures: ["12:30", "12:50"] },
            { line: "Ligne 2", status: "retard", nextDepartures: ["12:40", "13:00"] },
          ],
        )
      } catch (err) {
        setError("Unable to fetch transport data")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchTransport()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ok":
        return "bg-green-100 text-green-700 border-green-300"
      case "retard":
        return "bg-yellow-100 text-yellow-700 border-yellow-300"
      case "fermé":
        return "bg-red-100 text-red-700 border-red-300"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <Card className="border border-border hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Transportation</CardTitle>
            <CardDescription>Public transport status</CardDescription>
          </div>
          <Bus className="w-5 h-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {loading ? (
          <div className="h-20 flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : error ? (
          <div className="h-20 flex items-center justify-center text-destructive">{error}</div>
        ) : (
          lines.slice(0, 3).map((line) => (
            <div
              key={line.line}
              className="flex items-center justify-between pb-2 border-b border-border last:border-b-0"
            >
              <div>
                <p className="font-semibold text-foreground">{line.line}</p>
                <p className="text-xs text-muted-foreground">{line.nextDepartures.join(", ")}</p>
              </div>
              <Badge className={`${getStatusColor(line.status)} border`}>
                {line.status === "ok" ? "On Time" : line.status === "retard" ? "Delayed" : "Closed"}
              </Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
