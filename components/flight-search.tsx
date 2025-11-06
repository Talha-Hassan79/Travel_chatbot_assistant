"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Plane, MapPin, Calendar, Users } from "lucide-react"

interface FlightOffer {
  id: string
  departure: string
  arrival: string
  departureTime: string
  arrivalTime: string
  duration: string
  airline: string
  price: number
  stops: number
}

interface FlightSearchProps {
  onSelectFlight?: (flight: FlightOffer) => void
}

export default function FlightSearch({ onSelectFlight }: FlightSearchProps) {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [departDate, setDepartDate] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [searchResults, setSearchResults] = useState<FlightOffer[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const mockFlights: FlightOffer[] = [
    {
      id: "1",
      departure: "JFK",
      arrival: "LHR",
      departureTime: "10:30 AM",
      arrivalTime: "10:45 PM",
      duration: "7h 15m",
      airline: "British Airways",
      price: 450,
      stops: 0,
    },
    {
      id: "2",
      departure: "JFK",
      arrival: "LHR",
      departureTime: "2:15 PM",
      arrivalTime: "2:30 AM+1",
      duration: "8h 15m",
      airline: "Virgin Atlantic",
      price: 380,
      stops: 0,
    },
    {
      id: "3",
      departure: "JFK",
      arrival: "LHR",
      departureTime: "6:00 PM",
      arrivalTime: "6:45 AM+1",
      duration: "9h 45m",
      airline: "United Airlines",
      price: 320,
      stops: 1,
    },
  ]

  const handleSearch = () => {
    if (from && to && departDate) {
      setIsSearching(true)
      setTimeout(() => {
        setSearchResults(mockFlights)
        setIsSearching(false)
      }, 1000)
    }
  }

  return (
    <div className="w-full space-y-4">
      <Card className="p-4 bg-card">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">From</label>
            <div className="relative">
              <MapPin className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="NYC"
                value={from}
                onChange={(e) => setFrom(e.target.value.toUpperCase())}
                className="pl-8"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">To</label>
            <div className="relative">
              <MapPin className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="LHR"
                value={to}
                onChange={(e) => setTo(e.target.value.toUpperCase())}
                className="pl-8"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Depart</label>
            <div className="relative">
              <Calendar className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} className="pl-8" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Passengers</label>
            <div className="relative">
              <Users className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                min="1"
                max="9"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <div className="flex items-end">
            <Button
              onClick={handleSearch}
              disabled={isSearching}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Search
            </Button>
          </div>
        </div>
      </Card>

      {searchResults.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Available Flights</h3>
          {searchResults.map((flight) => (
            <Card key={flight.id} className="p-4 hover:bg-muted/50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-48">
                  <div className="flex items-center gap-3">
                    <Plane className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">{flight.airline}</p>
                      <p className="text-sm text-muted-foreground">
                        {flight.departure} → {flight.arrival}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center min-w-32">
                  <p className="font-semibold">{flight.departureTime}</p>
                  <p className="text-xs text-muted-foreground">{flight.duration}</p>
                </div>

                <div className="text-center min-w-32">
                  <p className="font-semibold">{flight.arrivalTime}</p>
                  <p className="text-xs text-muted-foreground">
                    {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`}
                  </p>
                </div>

                <div className="text-right min-w-32">
                  <p className="text-2xl font-bold text-primary">${flight.price}</p>
                  <Button
                    size="sm"
                    onClick={() => onSelectFlight?.(flight)}
                    className="mt-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Select
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
