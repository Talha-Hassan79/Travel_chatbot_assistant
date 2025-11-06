export interface Destination {
  id: string
  name: string
  country: string
  region: string
  description: string
  bestTimeToVisit: string
  attractions: string[]
  activities: string[]
  cuisine: string[]
  accommodation: string[]
  visaRequirements: string
  language: string
  currency: string
  averageDaily: number
  rating: number
}

export const destinations: Destination[] = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    region: "Europe",
    description:
      "The City of Light offers world-class museums, iconic landmarks like the Eiffel Tower, charming cafes, and exquisite cuisine. Paris is perfect for art lovers, romantics, and culture enthusiasts.",
    bestTimeToVisit: "April-June, September-October",
    attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Arc de Triomphe", "Sacré-Cœur"],
    activities: ["Museum tours", "River cruises", "Wine tasting", "Cooking classes", "Shopping on Champs-Élysées"],
    cuisine: ["French bistro", "Croissants", "Cheese", "Wine", "Macarons"],
    accommodation: ["5-star hotels", "Boutique hotels", "Airbnb apartments", "Budget hostels"],
    visaRequirements: "EU/US passport - Schengen visa may be required",
    language: "French",
    currency: "Euro",
    averageDaily: 150,
    rating: 4.9,
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    description:
      "Japan's capital blends ancient traditions with ultra-modern technology. Experience serene temples, bustling markets, neon-lit streets, and incredible food.",
    bestTimeToVisit: "March-May, September-November",
    attractions: ["Senso-ji Temple", "Shibuya Crossing", "Tokyo Tower", "Imperial Palace", "Meiji Shrine"],
    activities: ["Karaoke", "Anime pilgrimage", "Sumo wrestling", "Tea ceremony", "Shopping districts"],
    cuisine: ["Sushi", "Ramen", "Tempura", "Yakitori", "Mochi"],
    accommodation: ["Luxury hotels", "Capsule hotels", "Ryokan", "Budget hostels"],
    visaRequirements: "Passport valid for 6+ months - Visa typically not required for US/EU (90 days)",
    language: "Japanese",
    currency: "Japanese Yen",
    averageDaily: 120,
    rating: 4.8,
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    description:
      "A tropical paradise with beautiful beaches, ancient temples, rice terraces, and a vibrant culture. Perfect for relaxation, adventure, and spiritual experiences.",
    bestTimeToVisit: "April-October",
    attractions: ["Ubud Rice Terraces", "Tanah Lot Temple", "Mount Batur", "Seminyak Beach", "Tirta Empul Temple"],
    activities: ["Surfing", "Hiking", "Yoga retreats", "Diving", "Traditional ceremonies"],
    cuisine: ["Nasi Goreng", "Satay", "Fresh seafood", "Tropical fruits", "Balinese sambal"],
    accommodation: ["Beach resorts", "Villa rentals", "Eco-lodges", "Budget guesthouses"],
    visaRequirements: "Visa on arrival for most nationalities (30 days)",
    language: "Indonesian, Balinese",
    currency: "Indonesian Rupiah",
    averageDaily: 40,
    rating: 4.7,
  },
  {
    id: "newyork",
    name: "New York City",
    country: "United States",
    region: "North America",
    description:
      "The city that never sleeps offers world-renowned museums, Broadway shows, iconic skyline, diverse neighborhoods, and endless dining options.",
    bestTimeToVisit: "May-June, September-October",
    attractions: [
      "Statue of Liberty",
      "Central Park",
      "Times Square",
      "Empire State Building",
      "One World Observatory",
    ],
    activities: ["Broadway shows", "Museum visits", "Brooklyn bridge walk", "Food tours", "Rooftop bars"],
    cuisine: ["Hot dogs", "Pizza", "Bagels", "Delis", "International cuisine"],
    accommodation: ["Luxury hotels", "Mid-range hotels", "Budget hotels", "Airbnb"],
    visaRequirements: "US passport or valid visa required",
    language: "English",
    currency: "US Dollar",
    averageDaily: 200,
    rating: 4.6,
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    description:
      "A modern desert oasis known for luxury shopping, ultra-modern architecture, beautiful beaches, and desert adventures. One of the world's most visited cities.",
    bestTimeToVisit: "November-March",
    attractions: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Desert safaris", "Gold Souk"],
    activities: ["Shopping", "Skydiving", "Desert dune bashing", "Yacht cruises", "Indoor skiing"],
    cuisine: ["Arabic cuisine", "Shawarma", "Kebabs", "Fresh seafood", "International"],
    accommodation: ["Luxury resorts", "Beach hotels", "Budget hotels", "Apartment rentals"],
    visaRequirements: "Visa on arrival for most nationalities (30 days)",
    language: "Arabic, English",
    currency: "UAE Dirham",
    averageDaily: 180,
    rating: 4.5,
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    region: "Europe",
    description:
      "England's capital combines historic landmarks, modern culture, world-class museums, diverse neighborhoods, and vibrant entertainment scene.",
    bestTimeToVisit: "May-September",
    attractions: ["Big Ben", "Buckingham Palace", "Tower of London", "British Museum", "London Eye"],
    activities: ["Theater shows", "Museum tours", "Royal palace visits", "River Thames cruises", "Shopping"],
    cuisine: ["Fish and chips", "Sunday roast", "Afternoon tea", "Indian cuisine", "Pub food"],
    accommodation: ["Luxury hotels", "Boutique hotels", "Budget hotels", "Hostels"],
    visaRequirements: "Passport valid for 6+ months - UK visa typically required",
    language: "English",
    currency: "British Pound",
    averageDaily: 140,
    rating: 4.7,
  },
]

export function getDestination(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id)
}

export function searchDestinations(query: string): Destination[] {
  const q = query.toLowerCase()
  return destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.attractions.some((a) => a.toLowerCase().includes(q)) ||
      d.region.toLowerCase().includes(q),
  )
}

export function getDestinationsByRegion(region: string): Destination[] {
  return destinations.filter((d) => d.region.toLowerCase() === region.toLowerCase())
}
