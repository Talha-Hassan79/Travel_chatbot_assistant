export interface Booking {
  id: string
  type: "flight" | "hotel" | "activity"
  bookingReference: string
  customerName: string
  customerEmail: string
  bookingDate: string
  departureDate: string
  amount: number
  status: "confirmed" | "pending" | "cancelled"
  details: Record<string, any>
}

export interface SupportTicket {
  id: string
  bookingId: string
  issue: "cancellation" | "modification" | "refund" | "complaint" | "general"
  status: "open" | "in-progress" | "resolved"
  description: string
  requestedAction: string
  createdAt: string
  updatedAt: string
  resolution?: string
}

export const mockBookings: Booking[] = [
  {
    id: "1",
    type: "flight",
    bookingReference: "BA123456",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    bookingDate: "2025-01-15",
    departureDate: "2025-02-20",
    amount: 450,
    status: "confirmed",
    details: { airline: "British Airways", route: "NYC-LHR", date: "Feb 20, 2025" },
  },
  {
    id: "2",
    type: "hotel",
    bookingReference: "HT789012",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    bookingDate: "2025-01-16",
    departureDate: "2025-02-20",
    amount: 280,
    status: "confirmed",
    details: { hotel: "Luxury Crown Hotel", city: "London", nights: 5 },
  },
]

export function findBooking(reference: string): Booking | undefined {
  return mockBookings.find((b) => b.bookingReference.toLowerCase() === reference.toLowerCase())
}

export function createSupportTicket(
  booking: Booking,
  issue: SupportTicket["issue"],
  description: string,
): SupportTicket {
  return {
    id: Math.random().toString(36).substr(2, 9),
    bookingId: booking.id,
    issue,
    status: "open",
    description,
    requestedAction: issue,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

export function getRefundInfo(booking: Booking): { eligible: boolean; amount: number; policy: string } {
  const now = new Date()
  const departureDate = new Date(booking.departureDate)
  const daysUntilDeparture = Math.floor((departureDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  if (daysUntilDeparture > 7) {
    return {
      eligible: true,
      amount: booking.amount * 0.95, // 95% refund
      policy: "Full refund (95%) - Cancellation more than 7 days before departure",
    }
  } else if (daysUntilDeparture > 3) {
    return {
      eligible: true,
      amount: booking.amount * 0.75, // 75% refund
      policy: "Partial refund (75%) - Cancellation 3-7 days before departure",
    }
  } else if (daysUntilDeparture > 0) {
    return {
      eligible: true,
      amount: booking.amount * 0.5, // 50% refund
      policy: "Limited refund (50%) - Cancellation within 3 days of departure",
    }
  }

  return {
    eligible: false,
    amount: 0,
    policy: "Non-refundable - Departure date has passed",
  }
}
