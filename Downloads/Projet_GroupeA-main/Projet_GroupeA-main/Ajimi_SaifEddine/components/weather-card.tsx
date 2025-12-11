"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud } from "lucide-react"

interface WeatherData {
  zone: string
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
}

interface WeatherCardProps {
  zone: string
}

export default function WeatherCard({ zone }: WeatherCardProps) {
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true)
        const response = await fetch(`http://localhost:9999/gateway/weather/${zone}`)
        if (!response.ok) throw new Error("Failed to fetch weather")
        const jsonData = await response.json()
        // Map response to expected format
        setData({
          zone: zone,
          temperature: jsonData.temperature || 22,
          condition: jsonData.condition || "Partly Cloudy",
          humidity: jsonData.humidity || 65,
          windSpeed: jsonData.windSpeed || 12,
        })
      } catch (err) {
        // Set mock data on error for demo
        setData({
          zone: zone,
          temperature: 22,
          condition: "Partly Cloudy",
          humidity: 65,
          windSpeed: 12,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [zone])

  return (
    <Card className="border border-border hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Weather</CardTitle>
            <CardDescription>Current conditions</CardDescription>
          </div>
          <Cloud className="w-5 h-5 text-muted-foreground" />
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
              <div className="text-4xl font-bold text-foreground">{data?.temperature}°C</div>
              <span className="text-sm text-muted-foreground">{data?.condition}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-muted-foreground text-sm">Humidity</p>
                <p className="font-semibold text-foreground">{data?.humidity}%</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Wind Speed</p>
                <p className="font-semibold text-foreground">{data?.windSpeed} km/h</p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
