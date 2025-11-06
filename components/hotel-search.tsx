"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { MapPin, Calendar, Users, Star } from "lucide-react"

interface HotelOffer {
  id: string
  name: string
  city: string
  rating: number
  reviews: number
  price: number
  perNight: boolean
  image: string
  amenities: string[]
}

interface HotelSearchProps {
  onSelectHotel?: (hotel: HotelOffer) => void
}

export default function HotelSearch({ onSelectHotel }: HotelSearchProps) {
  const [location, setLocation] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [rooms, setRooms] = useState("1")
  const [searchResults, setSearchResults] = useState<HotelOffer[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const mockHotels: HotelOffer[] = [
    {
      id: "1",
      name: "Luxury Crown Hotel",
      city: "London",
      rating: 4.8,
      reviews: 1250,
      price: 280,
      perNight: true,
      image: "/luxury-hotel-exterior.png",
      amenities: ["Free WiFi", "Pool", "Gym", "Restaurant"],
    },
    {
      id: "2",
      name: "Modern City Plaza",
      city: "London",
      rating: 4.5,
      reviews: 890,
      price: 180,
      perNight: true,
      image: "/modern-hotel.png",
      amenities: ["Free WiFi", "Business Center", "Gym"],
    },
    {
      id: "3",
      name: "Budget Stay Inn",
      city: "London",
      rating: 4.2,
      reviews: 560,
      price: 95,
      perNight: true,
      image: "/budget-hotel.jpg",
      amenities: ["Free WiFi", "Breakfast Included"],
    },
  ]

  const handleSearch = () => {
    if (location && checkIn && checkOut) {
      setIsSearching(true)
      setTimeout(() => {
        setSearchResults(mockHotels)
        setIsSearching(false)
      }, 1000)
    }
  }

  return (
    <div className="w-full space-y-4">
      <Card className="p-4 bg-card">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Location</label>
            <div className="relative">
              <MapPin className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="City name"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Check-in</label>
            <div className="relative">
              <Calendar className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="pl-8" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Check-out</label>
            <div className="relative">
              <Calendar className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="pl-8" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Rooms</label>
            <div className="relative">
              <Users className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                type="number"
                min="1"
                max="9"
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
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
          <h3 className="font-semibold text-foreground">Available Hotels</h3>
          {searchResults.map((hotel) => (
            <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row gap-4 p-4">
                <img
                  src={hotel.image || "/placeholder.svg"}
                  alt={hotel.name}
                  className="w-full md:w-48 h-32 object-cover rounded-lg"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground">{hotel.name}</h3>
                        <p className="text-sm text-muted-foreground">{hotel.city}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span className="font-semibold">{hotel.rating}</span>
                        <span className="text-xs text-muted-foreground">({hotel.reviews})</span>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap mb-3">
                      {hotel.amenities.map((amenity, idx) => (
                        <span key={idx} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Per night</p>
                      <p className="text-2xl font-bold text-primary">${hotel.price}</p>
                    </div>
                    <Button
                      onClick={() => onSelectHotel?.(hotel)}
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
