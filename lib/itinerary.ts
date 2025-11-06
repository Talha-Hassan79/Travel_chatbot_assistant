export interface ItineraryDay {
  day: number
  date: string
  activities: Activity[]
  notes: string
}

export interface Activity {
  id: string
  title: string
  time: string
  location: string
  type: "attraction" | "meal" | "accommodation" | "transport" | "activity" | "rest"
  duration: string
  cost: number
}

export interface Itinerary {
  id: string
  title: string
  destination: string
  startDate: string
  endDate: string
  duration: number
  days: ItineraryDay[]
  totalCost: number
  createdAt: Date
}

export function createItinerary(title: string, destination: string, startDate: string, endDate: string): Itinerary {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1

  const days: ItineraryDay[] = []
  for (let i = 1; i <= duration; i++) {
    const date = new Date(start)
    date.setDate(date.getDate() + i - 1)
    days.push({
      day: i,
      date: date.toISOString().split("T")[0],
      activities: [],
      notes: "",
    })
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    title,
    destination,
    startDate,
    endDate,
    duration,
    days,
    totalCost: 0,
    createdAt: new Date(),
  }
}

export function addActivity(itinerary: Itinerary, dayIndex: number, activity: Activity): Itinerary {
  const updated = JSON.parse(JSON.stringify(itinerary)) as Itinerary
  if (updated.days[dayIndex]) {
    updated.days[dayIndex].activities.push(activity)
    updated.totalCost += activity.cost
  }
  return updated
}

export function removeActivity(itinerary: Itinerary, dayIndex: number, activityId: string): Itinerary {
  const updated = JSON.parse(JSON.stringify(itinerary)) as Itinerary
  if (updated.days[dayIndex]) {
    const activity = updated.days[dayIndex].activities.find((a) => a.id === activityId)
    if (activity) {
      updated.totalCost -= activity.cost
      updated.days[dayIndex].activities = updated.days[dayIndex].activities.filter((a) => a.id !== activityId)
    }
  }
  return updated
}
