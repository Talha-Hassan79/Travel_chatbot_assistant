"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { destinations, searchDestinations, getDestinationsByRegion } from "@/lib/destinations"
import { MapPin, Globe } from "lucide-react"

interface DestinationSearchProps {
  onSelectDestination?: (destinationId: string) => void
}

const regions = ["Europe", "Asia", "North America", "Middle East", "Africa", "South America", "Australia & Oceania"]

export default function DestinationSearch({ onSelectDestination }: DestinationSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [searchResults, setSearchResults] = useState(destinations)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      const results = searchDestinations(query)
      setSearchResults(results)
      setSelectedRegion(null)
    } else {
      setSearchResults(destinations)
    }
  }

  const handleRegionFilter = (region: string) => {
    setSelectedRegion(region)
    setSearchQuery("")
    const results = getDestinationsByRegion(region)
    setSearchResults(results)
  }

  const displayResults = selectedRegion
    ? getDestinationsByRegion(selectedRegion)
    : searchQuery
      ? searchResults
      : destinations

  return (
    <div className="w-full space-y-4">
      {/* Search Bar */}
      <Card className="p-4 bg-card">
        <div className="relative">
          <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search destinations (Paris, Tokyo, Bali, etc.)"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Region Filter */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Globe className="w-4 h-4 text-primary" />
          Browse by Region
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {regions.map((region) => (
            <Button
              key={region}
              variant={selectedRegion === region ? "default" : "outline"}
              onClick={() => handleRegionFilter(region)}
              className="bg-muted hover:bg-muted/80 text-foreground border-border"
            >
              {region}
            </Button>
          ))}
        </div>
      </Card>

      {/* Destination List */}
      {displayResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {displayResults.map((dest) => (
            <Card
              key={dest.id}
              className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onSelectDestination?.(dest.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-foreground">{dest.name}</h3>
                  <p className="text-sm text-muted-foreground">{dest.country}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">{dest.rating}</div>
                  <p className="text-xs text-muted-foreground">★</p>
                </div>
              </div>
              <p className="text-sm text-foreground line-clamp-2 mb-3">{dest.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                  From ${dest.averageDaily}/day
                </span>
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectDestination?.(dest.id)
                  }}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Explore
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center bg-card">
          <p className="text-muted-foreground">No destinations found matching your search.</p>
        </Card>
      )}
    </div>
  )
}
