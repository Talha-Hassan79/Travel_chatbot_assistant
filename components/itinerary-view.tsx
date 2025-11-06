"use client"

import type { Itinerary } from "@/lib/itinerary"
import { Card } from "@/components/ui/card"
import { Calendar, MapPin, DollarSign, Clock } from "lucide-react"

interface ItineraryViewProps {
  itinerary: Itinerary
}

export default function ItineraryView({ itinerary }: ItineraryViewProps) {
  const getDayColor = (index: number) => {
    const colors = ["bg-blue-100 text-blue-900", "bg-green-100 text-green-900", "bg-purple-100 text-purple-900"]
    return colors[index % colors.length]
  }

  return (
    <div className="w-full space-y-4">
      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">{itinerary.title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <MapPin className="w-5 h-5 mb-2" />
            <p className="text-sm opacity-80">Destination</p>
            <p className="font-semibold">{itinerary.destination}</p>
          </div>
          <div>
            <Calendar className="w-5 h-5 mb-2" />
            <p className="text-sm opacity-80">Duration</p>
            <p className="font-semibold">{itinerary.duration} days</p>
          </div>
          <div>
            <Clock className="w-5 h-5 mb-2" />
            <p className="text-sm opacity-80">Dates</p>
            <p className="font-semibold text-sm">
              {new Date(itinerary.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </p>
          </div>
          <div>
            <DollarSign className="w-5 h-5 mb-2" />
            <p className="text-sm opacity-80">Budget</p>
            <p className="font-semibold">${itinerary.totalCost}</p>
          </div>
        </div>
      </Card>

      {/* Daily Breakdown */}
      <div className="space-y-3">
        {itinerary.days.map((day) => (
          <Card key={day.day} className="p-4 bg-card">
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDayColor(day.day - 1)}`}>
                  Day {day.day}
                </span>
                <span className="text-sm text-muted-foreground">{day.date}</span>
              </div>
            </div>

            {day.activities.length > 0 ? (
              <div className="space-y-2 mb-3">
                {day.activities.map((activity, idx) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className="pt-1">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      {idx < day.activities.length - 1 && <div className="w-0.5 h-12 bg-border mx-1.5"></div>}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{activity.time}</span>
                        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded capitalize">
                          {activity.type}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-foreground mb-1">{activity.title}</p>
                      <p className="text-xs text-muted-foreground mb-1">{activity.location}</p>
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        {activity.duration && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {activity.duration}
                          </span>
                        )}
                        {activity.cost > 0 && (
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />${activity.cost}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">No activities planned</p>
            )}

            {day.notes && (
              <div className="pt-3 border-t border-border mt-3">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Notes:</span> {day.notes}
                </p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
