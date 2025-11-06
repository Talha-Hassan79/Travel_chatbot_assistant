export interface User {
  id: string
  name: string
  email: string
  phone: string
  preferences: UserPreferences
  savedDestinations: string[]
  bookings: string[]
}

export interface UserPreferences {
  currency: string
  language: string
  travelStyle: "luxury" | "budget" | "comfort" | "adventure"
  favoriteRegions: string[]
  notificationsEnabled: boolean
}

const mockUsers: User[] = [
  {
    id: "user-1",
    name: "John Doe",
    email: "laiba@example.com",
    phone: "+1-555-0123",
    preferences: {
      currency: "USD",
      language: "English",
      travelStyle: "luxury",
      favoriteRegions: ["Europe", "Asia"],
      notificationsEnabled: true,
    },
    savedDestinations: ["paris", "tokyo"],
    bookings: ["BA123456", "HT789012"],
  },
]

export function createUser(name: string, email: string, password: string): User {
  const user: User = {
    id: `user-${Date.now()}`,
    name,
    email,
    phone: "",
    preferences: {
      currency: "USD",
      language: "English",
      travelStyle: "comfort",
      favoriteRegions: [],
      notificationsEnabled: true,
    },
    savedDestinations: [],
    bookings: [],
  }
  mockUsers.push(user)
  return user
}

export function getUser(id: string): User | undefined {
  return mockUsers.find((u) => u.id === id)
}

export function findUserByEmail(email: string): User | undefined {
  return mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export function updateUserPreferences(userId: string, preferences: Partial<UserPreferences>): User | undefined {
  const user = getUser(userId)
  if (user) {
    user.preferences = { ...user.preferences, ...preferences }
  }
  return user
}

export function addSavedDestination(userId: string, destinationId: string): User | undefined {
  const user = getUser(userId)
  if (user && !user.savedDestinations.includes(destinationId)) {
    user.savedDestinations.push(destinationId)
  }
  return user
}
