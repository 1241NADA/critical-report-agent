"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

interface AirQualityData {
  zone?: string
  return?: number
  aqi?: number
}

interface AirQualityCardProps {
  zone: string
}

export default function AirQualityCard({ zone }: AirQualityCardProps) {
  const [data, setData] = useState<AirQualityData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAirQuality = async () => {
      try {
        setLoading(true)
        const response = await fetch(`http://localhost:9999/gateway/air/aqi?zone=${zone}`)
        if (!response.ok) throw new Error("Failed to fetch air quality")
        const data = await response.json()
        setData(data)
        setError(null)
      } catch (err) {
        setError("Unable to fetch air quality data")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchAirQuality()
  }, [zone])

  const getAQIStatus = (aqi?: number) => {
    const value = aqi || data?.return
    if (!value) return { label: "Unknown", color: "bg-gray-500", textColor: "text-gray-700" }
    if (value < 50) return { label: "Good", color: "bg-green-500", textColor: "text-green-700" }
    if (value < 100) return { label: "Moderate", color: "bg-yellow-500", textColor: "text-yellow-700" }
    if (value < 150)
      return { label: "Unhealthy for Sensitive Groups", color: "bg-orange-500", textColor: "text-orange-700" }
    return { label: "Unhealthy", color: "bg-red-500", textColor: "text-red-700" }
  }

  const status = getAQIStatus()
  const aqiValue = data?.return || 0

  return (
    <Card className="border border-border hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Air Quality</CardTitle>
            <CardDescription>Real-time AQI monitoring</CardDescription>
          </div>
          <AlertCircle className="w-5 h-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <div className="h-20 flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : error ? (
          <div className="h-20 flex items-center justify-center text-destructive">{error}</div>
        ) : (
          <>
            <div className="flex items-baseline gap-2">
              <div className="text-4xl font-bold text-foreground">{aqiValue}</div>
              <span className="text-sm text-muted-foreground">AQI Index</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${status.color}`}></div>
              <span className={`text-sm font-medium ${status.textColor}`}>{status.label}</span>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">CO2</p>
                  <p className="font-semibold">410 ppm</p>
                </div>
                <div>
                  <p className="text-muted-foreground">PM2.5</p>
                  <p className="font-semibold">35 µg/m³</p>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
