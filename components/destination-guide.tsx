"use client"

import type { Destination } from "@/lib/destinations"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, DollarSign, Star, Utensils, MapPinIcon } from "lucide-react"

interface DestinationGuideProps {
  destination: Destination
  onBook?: () => void
}

export default function DestinationGuide({ destination, onBook }: DestinationGuideProps) {
  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <Card className="bg-primary text-primary-foreground p-6 rounded-lg overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">{destination.name}</h2>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{destination.country}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary-foreground" />
              <span>{destination.rating}/5</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span>${destination.averageDaily}/day</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Description */}
      <Card className="p-4 bg-card">
        <p className="text-foreground leading-relaxed">{destination.description}</p>
      </Card>

      {/* Best Time to Visit */}
      <Card className="p-4 bg-card">
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-foreground mb-1">Best Time to Visit</h3>
            <p className="text-sm text-muted-foreground">{destination.bestTimeToVisit}</p>
          </div>
        </div>
      </Card>

      {/* Key Information Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <Card className="p-3 bg-card">
          <p className="text-xs text-muted-foreground mb-1">Language</p>
          <p className="font-semibold text-foreground text-sm">{destination.language}</p>
        </Card>
        <Card className="p-3 bg-card">
          <p className="text-xs text-muted-foreground mb-1">Currency</p>
          <p className="font-semibold text-foreground text-sm">{destination.currency}</p>
        </Card>
        <Card className="p-3 bg-card">
          <p className="text-xs text-muted-foreground mb-1">Visa</p>
          <p className="font-semibold text-foreground text-sm text-xs">{destination.visaRequirements}</p>
        </Card>
      </div>

      {/* Attractions */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <MapPinIcon className="w-5 h-5 text-primary" />
          Top Attractions
        </h3>
        <div className="space-y-2">
          {destination.attractions.map((attraction, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-foreground">{attraction}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Activities */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3">Popular Activities</h3>
        <div className="flex flex-wrap gap-2">
          {destination.activities.map((activity, idx) => (
            <span key={idx} className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
              {activity}
            </span>
          ))}
        </div>
      </Card>

      {/* Cuisine */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Utensils className="w-5 h-5 text-primary" />
          Must-Try Cuisine
        </h3>
        <div className="flex flex-wrap gap-2">
          {destination.cuisine.map((dish, idx) => (
            <span key={idx} className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-full">
              {dish}
            </span>
          ))}
        </div>
      </Card>

      {/* Accommodation */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3">Accommodation Options</h3>
        <div className="space-y-2">
          {destination.accommodation.map((type, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-foreground">{type}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Book Now */}
      <Button onClick={onBook} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 text-base">
        Start Planning Your Trip
      </Button>
    </div>
  )
}
