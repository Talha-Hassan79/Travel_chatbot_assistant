"use client"

import { Button } from "@/components/ui/button"
import { Plane, Hotel, MapPin, Calendar } from "lucide-react"

interface QuickActionsProps {
  onActionSelect: (action: string) => void
}

export default function QuickActions({ onActionSelect }: QuickActionsProps) {
  const actions = [
    {
      icon: Plane,
      label: "Search Flights",
      query: "Help me search for flights",
    },
    {
      icon: Hotel,
      label: "Find Hotels",
      query: "I need to find a hotel",
    },
    {
      icon: MapPin,
      label: "Explore Destinations",
      query: "Tell me about travel destinations",
    },
    {
      icon: Calendar,
      label: "Plan Itinerary",
      query: "Help me plan my itinerary",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {actions.map((action, index) => {
        const Icon = action.icon
        return (
          <Button
            key={index}
            variant="outline"
            onClick={() => onActionSelect(action.query)}
            className="flex flex-col items-center gap-2 h-auto py-3 hover:bg-primary hover:text-primary-foreground border-border"
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium text-center">{action.label}</span>
          </Button>
        )
      })}
    </div>
  )
}
