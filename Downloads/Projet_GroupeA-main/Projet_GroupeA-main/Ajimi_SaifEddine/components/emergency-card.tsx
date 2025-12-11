"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

interface Emergency {
  id: string
  type: string
  location: string
  status: string
  timestamp: string
}

export default function EmergencyCard() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEmergencies = async () => {
      try {
        setLoading(true)
        const response = await fetch("http://localhost:9999/gateway/emergencies")
        if (!response.ok) throw new Error("Failed to fetch emergencies")
        const data = await response.json()
        setEmergencies(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error(err)
        // Mock data for demo
        setEmergencies([
          { id: "1", type: "Medical", location: "CentreVille", status: "Active", timestamp: new Date().toISOString() },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchEmergencies()
  }, [])

  const triggerEmergency = async (type: string) => {
    try {
      const response = await fetch("http://localhost:9999/gateway/emergency/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, location: "CentreVille" }),
      })
      if (response.ok) {
        // Refresh emergencies list
        const data = await response.json()
        setEmergencies((prev) => [data, ...prev])
      }
    } catch (err) {
      console.error("Failed to trigger emergency:", err)
    }
  }

  return (
    <Card className="border border-border hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Emergency Management</CardTitle>
            <CardDescription>Active incidents</CardDescription>
          </div>
          <AlertTriangle className="w-5 h-5 text-destructive" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <div className="h-20 flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : (
          <>
            {emergencies.length > 0 && (
              <div className="space-y-2 mb-4">
                {emergencies.slice(0, 2).map((em) => (
                  <Alert key={em.id} variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-sm">
                      {em.type} at {em.location}
                    </span>
                  </Alert>
                ))}
              </div>
            )}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">TRIGGER INCIDENT</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs bg-transparent"
                  onClick={() => triggerEmergency("Medical")}
                >
                  Medical
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs bg-transparent"
                  onClick={() => triggerEmergency("Fire")}
                >
                  Fire
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
