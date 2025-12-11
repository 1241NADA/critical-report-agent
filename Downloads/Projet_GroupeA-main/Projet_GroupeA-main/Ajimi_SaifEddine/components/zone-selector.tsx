"use client"

import { Button } from "@/components/ui/button"

interface ZoneSelectorProps {
  selectedZone: string
  onZoneChange: (zone: string) => void
}

const ZONES = ["CentreVille", "Nord", "Sud", "Est", "Ouest"]

export default function ZoneSelector({ selectedZone, onZoneChange }: ZoneSelectorProps) {
  /* Updated with gradient styling for active zone button */
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 flex-wrap">
      {ZONES.map((zone) => (
        <Button
          key={zone}
          onClick={() => onZoneChange(zone)}
          className={`whitespace-nowrap transition-all ${
            selectedZone === zone
              ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg"
              : "bg-card border border-border text-foreground hover:border-primary/50"
          }`}
        >
          {zone}
        </Button>
      ))}
    </div>
  )
}
