"use client"

import { useState, useEffect } from "react"
import { Menu, Settings, LogOut } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import AirQualityCard from "@/components/air-quality-card"
import TransportCard from "@/components/transport-card"
import WeatherCard from "@/components/weather-card"
import EmergencyCard from "@/components/emergency-card"
import ZoneSelector from "@/components/zone-selector"
import StatusIndicator from "@/components/status-indicator"

export default function Dashboard() {
  const [selectedZone, setSelectedZone] = useState("CentreVille")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(false)
  }, [])

  /* Redesigned with sidebar navigation and modern card-based layout */
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 flex">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-20"} bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col`}
      >
        <div className="h-16 border-b border-sidebar-border flex items-center justify-between px-4">
          <div className={`${sidebarOpen ? "block" : "hidden"} font-bold text-lg text-sidebar-primary`}>SmartCity</div>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="w-8 h-8">
            <Menu className="w-4 h-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          {[
            { icon: "📊", label: "Dashboard", active: true },
            { icon: "🗺️", label: "Zones", active: false },
            { icon: "⚡", label: "Analytics", active: false },
            { icon: "🔔", label: "Alerts", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/10"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-sidebar-border p-4 space-y-2">
          <Button
            variant="ghost"
            size={sidebarOpen ? "default" : "icon"}
            className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/10"
          >
            <Settings className="w-4 h-4" />
            {sidebarOpen && <span className="text-sm">Settings</span>}
          </Button>
          <Button
            variant="ghost"
            size={sidebarOpen ? "default" : "icon"}
            className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/10"
          >
            <LogOut className="w-4 h-4" />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-6 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Urban Intelligence</h1>
              <p className="text-sm text-muted-foreground">Real-time city monitoring dashboard</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusIndicator />
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Zone Selector */}
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">Select Monitoring Zone</h2>
            <ZoneSelector selectedZone={selectedZone} onZoneChange={setSelectedZone} />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/30">
              <CardContent className="pt-6">
                <div className="text-sm text-muted-foreground mb-2">Active Zone</div>
                <div className="text-2xl font-bold text-foreground">{selectedZone}</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-secondary/10 to-transparent border-secondary/30">
              <CardContent className="pt-6">
                <div className="text-sm text-muted-foreground mb-2">System Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="font-semibold text-foreground">Online</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/30">
              <CardContent className="pt-6">
                <div className="text-sm text-muted-foreground mb-2">Active Alerts</div>
                <div className="text-2xl font-bold text-foreground">2</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-destructive/10 to-transparent border-destructive/30">
              <CardContent className="pt-6">
                <div className="text-sm text-muted-foreground mb-2">Uptime</div>
                <div className="text-2xl font-bold text-foreground">98.5%</div>
              </CardContent>
            </Card>
          </div>

          {/* Service Cards Grid - New Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AirQualityCard zone={selectedZone} />
            <WeatherCard zone={selectedZone} />
            <TransportCard />
            <EmergencyCard />
          </div>

          {/* Footer */}
          <Card className="bg-muted/30 border-muted">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Last Update</p>
                  <p className="font-semibold text-foreground">{new Date().toLocaleTimeString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Connected Services</p>
                  <p className="font-semibold text-foreground">5/5 Active</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Data Refresh</p>
                  <p className="font-semibold text-foreground">Real-time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
