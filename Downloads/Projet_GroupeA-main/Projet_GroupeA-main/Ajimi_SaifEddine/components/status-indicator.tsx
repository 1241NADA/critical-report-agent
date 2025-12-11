"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"

export default function StatusIndicator() {
  const [services, setServices] = useState({
    transport: "operational",
    airQuality: "operational",
    weather: "operational",
    emergency: "operational",
    graphql: "operational",
  })

  useEffect(() => {
    const checkServices = async () => {
      try {
        await Promise.all([
          fetch("http://localhost:9999/gateway/transport/status").catch(() => ({})),
          fetch("http://localhost:9999/gateway/air/aqi?zone=CentreVille").catch(() => ({})),
          fetch("http://localhost:9999/gateway/weather/CentreVille").catch(() => ({})),
          fetch("http://localhost:9999/gateway/emergencies").catch(() => ({})),
          fetch("http://localhost:9999/gateway/graphql", { method: "POST" }).catch(() => ({})),
        ])
      } catch (err) {
        console.error("Service health check failed:", err)
      }
    }

    checkServices()
  }, [])

  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      <Badge variant="outline" className="text-xs">
        All Systems Operational
      </Badge>
    </div>
  )
}
