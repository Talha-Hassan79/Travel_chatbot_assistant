"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { findBooking, createSupportTicket, getRefundInfo, type Booking, type SupportTicket } from "@/lib/bookings"
import { AlertCircle, CheckCircle, Clock, FileText } from "lucide-react"

type SupportStep = "search" | "booking-details" | "issue-type" | "details" | "confirmation"

interface CustomerSupportProps {
  onIssueSubmit?: (ticket: SupportTicket) => void
}

const issueTypes = [
  { id: "cancellation", label: "Cancel Booking", description: "I want to cancel my booking" },
  { id: "modification", label: "Modify Booking", description: "I need to change dates or details" },
  { id: "refund", label: "Refund Status", description: "Check refund eligibility and status" },
  { id: "complaint", label: "File Complaint", description: "Report an issue with my booking" },
  { id: "general", label: "General Inquiry", description: "Other questions or concerns" },
]

export default function CustomerSupport({ onIssueSubmit }: CustomerSupportProps) {
  const [step, setStep] = useState<SupportStep>("search")
  const [bookingReference, setBookingReference] = useState("")
  const [booking, setBooking] = useState<Booking | null>(null)
  const [selectedIssue, setSelectedIssue] = useState<string>("")
  const [description, setDescription] = useState("")
  const [ticket, setTicket] = useState<SupportTicket | null>(null)
  const [searchError, setSearchError] = useState("")

  const handleSearch = () => {
    if (!bookingReference.trim()) {
      setSearchError("Please enter a booking reference")
      return
    }

    const found = findBooking(bookingReference)
    if (found) {
      setBooking(found)
      setStep("booking-details")
      setSearchError("")
    } else {
      setSearchError("Booking not found. Please check your reference number.")
    }
  }

  const handleIssueSelect = (issueId: string) => {
    setSelectedIssue(issueId)
    setStep("details")
  }

  const handleSubmitIssue = () => {
    if (booking && selectedIssue && description.trim()) {
      const newTicket = createSupportTicket(booking, selectedIssue as any, description)
      setTicket(newTicket)
      onIssueSubmit?.(newTicket)
      setStep("confirmation")
    }
  }

  const handleReset = () => {
    setStep("search")
    setBookingReference("")
    setBooking(null)
    setSelectedIssue("")
    setDescription("")
    setTicket(null)
    setSearchError("")
  }

  if (step === "search") {
    return (
      <div className="w-full space-y-4">
        <Card className="p-4 bg-card">
          <h3 className="font-semibold text-foreground mb-4">Find Your Booking</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Enter your booking reference to access support options and manage your reservation.
          </p>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Booking Reference</label>
              <Input
                placeholder="e.g., BA123456"
                value={bookingReference}
                onChange={(e) => {
                  setBookingReference(e.target.value.toUpperCase())
                  setSearchError("")
                }}
                className="mt-1"
              />
            </div>

            {searchError && (
              <div className="flex gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{searchError}</span>
              </div>
            )}

            <Button
              onClick={handleSearch}
              disabled={!bookingReference.trim()}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Search Booking
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (step === "booking-details" && booking) {
    return (
      <div className="w-full space-y-4">
        {/* Booking Info */}
        <Card className="bg-primary text-primary-foreground p-4 rounded-lg">
          <h3 className="font-semibold mb-3">Booking Details</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="opacity-80">Reference</p>
              <p className="font-semibold">{booking.bookingReference}</p>
            </div>
            <div>
              <p className="opacity-80">Status</p>
              <p className="font-semibold capitalize">{booking.status}</p>
            </div>
            <div>
              <p className="opacity-80">Type</p>
              <p className="font-semibold capitalize">{booking.type}</p>
            </div>
            <div>
              <p className="opacity-80">Amount</p>
              <p className="font-semibold">${booking.amount}</p>
            </div>
          </div>
        </Card>

        {/* Issue Selection */}
        <Card className="p-4 bg-card">
          <h3 className="font-semibold text-foreground mb-4">How can we help?</h3>
          <div className="space-y-2">
            {issueTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => handleIssueSelect(type.id)}
                className="w-full text-left p-3 rounded-lg border border-border hover:bg-muted hover:border-primary transition-colors"
              >
                <p className="font-medium text-foreground">{type.label}</p>
                <p className="text-xs text-muted-foreground">{type.description}</p>
              </button>
            ))}
          </div>
        </Card>

        <Button
          onClick={handleReset}
          variant="outline"
          className="w-full bg-muted hover:bg-muted/80 text-foreground border-border"
        >
          Search Different Booking
        </Button>
      </div>
    )
  }

  if (step === "details" && booking) {
    const refundInfo = selectedIssue === "refund" ? getRefundInfo(booking) : null

    return (
      <div className="w-full space-y-4">
        {/* Refund Info */}
        {refundInfo && (
          <Card className={`p-4 rounded-lg ${refundInfo.eligible ? "bg-green-50" : "bg-yellow-50"}`}>
            <div className="flex gap-3">
              {refundInfo.eligible ? (
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
              )}
              <div>
                <p className={`font-semibold ${refundInfo.eligible ? "text-green-900" : "text-yellow-900"}`}>
                  {refundInfo.eligible ? "Refund Eligible" : "Non-Refundable"}
                </p>
                <p className={`text-sm ${refundInfo.eligible ? "text-green-800" : "text-yellow-800"}`}>
                  {refundInfo.policy}
                </p>
                {refundInfo.eligible && (
                  <p className="text-sm font-semibold text-green-900 mt-2">
                    Refund Amount: ${refundInfo.amount.toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Description */}
        <Card className="p-4 bg-card">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Provide Details (Optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Please explain your situation in detail..."
            className="w-full min-h-32 p-3 text-sm rounded-md border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Card>

        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={handleSubmitIssue} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
            Submit Request
          </Button>
          <Button
            onClick={() => setStep("booking-details")}
            variant="outline"
            className="bg-muted hover:bg-muted/80 text-foreground border-border"
          >
            Back
          </Button>
        </div>
      </div>
    )
  }

  if (step === "confirmation" && ticket) {
    return (
      <div className="w-full space-y-4">
        <Card className="bg-green-50 p-6 rounded-lg text-center">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-green-900 mb-2">Request Submitted</h3>
          <p className="text-green-800 mb-4">Your support ticket has been created successfully.</p>
          <p className="text-sm font-mono text-green-700 bg-white p-2 rounded">Ticket ID: {ticket.id}</p>
        </Card>

        <Card className="p-4 bg-card">
          <h3 className="font-semibold text-foreground mb-3">What Happens Next?</h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">You'll receive updates via email</p>
                <p className="text-xs text-muted-foreground">
                  We'll send confirmation and updates to {booking?.customerEmail}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <FileText className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Support team will review your request</p>
                <p className="text-xs text-muted-foreground">Typically resolved within 24-48 hours</p>
              </div>
            </div>
          </div>
        </Card>

        <Button onClick={handleReset} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          Return to Support
        </Button>
      </div>
    )
  }

  return null
}
