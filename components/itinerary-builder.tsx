"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { createItinerary, type Itinerary, type Activity } from "@/lib/itinerary"
import { Plus, Trash2, Calendar, MapPin, DollarSign, Clock } from "lucide-react"

interface ItineraryBuilderProps {
  onCreateItinerary?: (itinerary: Itinerary) => void
}

const activityTypes = ["attraction", "meal", "accommodation", "transport", "activity", "rest"]

export default function ItineraryBuilder({ onCreateItinerary }: ItineraryBuilderProps) {
  const [step, setStep] = useState<"initial" | "build">("initial")
  const [title, setTitle] = useState("")
  const [destination, setDestination] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [itinerary, setItinerary] = useState<Itinerary | null>(null)
  const [selectedDay, setSelectedDay] = useState(0)
  const [newActivity, setNewActivity] = useState({
    title: "",
    time: "",
    location: "",
    type: "activity" as Activity["type"],
    duration: "",
    cost: 0,
  })

  const handleCreateItinerary = () => {
    if (title && destination && startDate && endDate) {
      const newItinerary = createItinerary(title, destination, startDate, endDate)
      setItinerary(newItinerary)
      setStep("build")
    }
  }

  const handleAddActivity = () => {
    if (itinerary && newActivity.title && newActivity.time) {
      const activity: Activity = {
        id: Math.random().toString(36).substr(2, 9),
        ...newActivity,
      }

      const updatedItinerary = { ...itinerary }
      if (updatedItinerary.days[selectedDay]) {
        updatedItinerary.days[selectedDay].activities.push(activity)
        updatedItinerary.totalCost += newActivity.cost
      }

      setItinerary(updatedItinerary)
      setNewActivity({ title: "", time: "", location: "", type: "activity", duration: "", cost: 0 })
    }
  }

  const handleRemoveActivity = (dayIndex: number, activityId: string) => {
    if (itinerary) {
      const activity = itinerary.days[dayIndex].activities.find((a) => a.id === activityId)
      if (activity) {
        const updated = { ...itinerary }
        updated.days[dayIndex].activities = updated.days[dayIndex].activities.filter((a) => a.id !== activityId)
        updated.totalCost -= activity.cost
        setItinerary(updated)
      }
    }
  }

  const handleSaveItinerary = () => {
    if (itinerary) {
      onCreateItinerary?.(itinerary)
    }
  }

  if (step === "initial") {
    return (
      <div className="w-full space-y-4">
        <Card className="p-4 bg-card">
          <h3 className="font-semibold text-foreground mb-4">Create Your Itinerary</h3>

          <div className="space-y-3 mb-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Trip Title</label>
              <Input
                placeholder="e.g., Paris Summer Getaway"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Destination</label>
              <Input
                placeholder="e.g., Paris, France"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Start Date</label>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">End Date</label>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1" />
              </div>
            </div>
          </div>

          <Button
            onClick={handleCreateItinerary}
            disabled={!title || !destination || !startDate || !endDate}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Create Itinerary
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <Card className="bg-primary text-primary-foreground p-4 rounded-lg">
        <h2 className="text-xl font-bold mb-2">{itinerary?.title}</h2>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{itinerary?.destination}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{itinerary?.duration} days</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            <span>${itinerary?.totalCost || 0}</span>
          </div>
        </div>
      </Card>

      {/* Days Navigation */}
      <Card className="p-3 bg-card">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {itinerary?.days.map((day) => (
            <Button
              key={day.day}
              variant={selectedDay === day.day - 1 ? "default" : "outline"}
              onClick={() => setSelectedDay(day.day - 1)}
              className={`flex-shrink-0 ${
                selectedDay === day.day - 1
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                  : "bg-muted hover:bg-muted/80 text-foreground border-border"
              }`}
            >
              Day {day.day}
            </Button>
          ))}
        </div>
      </Card>

      {/* Current Day Activities */}
      {itinerary && itinerary.days[selectedDay] && (
        <div className="space-y-3">
          <Card className="p-4 bg-card">
            <h3 className="font-semibold text-foreground mb-3">Day {selectedDay + 1} Activities</h3>

            {/* Add Activity Form */}
            <div className="space-y-2 mb-4 pb-4 border-b border-border">
              <Input
                placeholder="Activity title"
                value={newActivity.title}
                onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                className="text-sm"
              />

              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="time"
                  value={newActivity.time}
                  onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })}
                  className="text-sm"
                />
                <select
                  value={newActivity.type}
                  onChange={(e) => setNewActivity({ ...newActivity, type: e.target.value as Activity["type"] })}
                  className="text-sm rounded-md border border-border bg-input text-foreground px-3 py-2"
                >
                  {activityTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                placeholder="Location"
                value={newActivity.location}
                onChange={(e) => setNewActivity({ ...newActivity, location: e.target.value })}
                className="text-sm"
              />

              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="text"
                  placeholder="Duration (e.g., 2 hours)"
                  value={newActivity.duration}
                  onChange={(e) => setNewActivity({ ...newActivity, duration: e.target.value })}
                  className="text-sm"
                />
                <Input
                  type="number"
                  placeholder="Cost ($)"
                  value={newActivity.cost}
                  onChange={(e) => setNewActivity({ ...newActivity, cost: Number.parseFloat(e.target.value) || 0 })}
                  className="text-sm"
                />
              </div>

              <Button
                onClick={handleAddActivity}
                disabled={!newActivity.title || !newActivity.time}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Activity
              </Button>
            </div>

            {/* Activities List */}
            <div className="space-y-2">
              {itinerary.days[selectedDay].activities.length > 0 ? (
                itinerary.days[selectedDay].activities.map((activity) => (
                  <div key={activity.id} className="p-3 bg-muted rounded-lg flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-1 rounded capitalize">
                          {activity.type}
                        </span>
                        <span className="text-sm font-semibold text-foreground">{activity.time}</span>
                      </div>
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.location}</p>
                      <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.duration}
                        </div>
                        {activity.cost > 0 && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />${activity.cost}
                          </div>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveActivity(selectedDay, activity.id)}
                      className="text-destructive hover:text-destructive/90"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No activities added yet</p>
              )}
            </div>
          </Card>

          {/* Notes */}
          <Card className="p-4 bg-card">
            <label className="text-xs font-medium text-muted-foreground mb-2 block">Day Notes</label>
            <textarea
              value={itinerary.days[selectedDay].notes}
              onChange={(e) => {
                const updated = { ...itinerary }
                updated.days[selectedDay].notes = e.target.value
                setItinerary(updated)
              }}
              placeholder="Add any notes for this day..."
              className="w-full min-h-20 p-2 text-sm rounded-md border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </Card>
        </div>
      )}

      {/* Save Button */}
      <div className="flex gap-2">
        <Button onClick={handleSaveItinerary} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          Save Itinerary
        </Button>
        <Button
          onClick={() => {
            setStep("initial")
            setItinerary(null)
            setTitle("")
            setDestination("")
            setStartDate("")
            setEndDate("")
          }}
          variant="outline"
          className="bg-muted hover:bg-muted/80 text-foreground border-border"
        >
          Create New
        </Button>
      </div>
    </div>
  )
}
