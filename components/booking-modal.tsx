"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  type: "flight" | "hotel" | "activity"
  selectedItem?: any
}

export default function BookingModal({ isOpen, onClose, type, selectedItem }: BookingModalProps) {
  if (!isOpen) return null

  const getTitle = () => {
    switch (type) {
      case "flight":
        return `Confirm Flight - ${selectedItem?.airline}`
      case "hotel":
        return `Confirm Hotel - ${selectedItem?.name}`
      case "activity":
        return "Confirm Activity"
      default:
        return "Confirm Booking"
    }
  }

  const getPrice = () => {
    return selectedItem?.price || 0
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-card p-6 relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold mb-4">{getTitle()}</h2>

        <div className="space-y-4 mb-6">
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Total Price</p>
            <p className="text-3xl font-bold text-primary">${getPrice()}</p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-foreground">Booking Details</p>
            {type === "flight" && (
              <>
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Airline:</span> {selectedItem?.airline}
                </p>
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Route:</span> {selectedItem?.departure} →{" "}
                  {selectedItem?.arrival}
                </p>
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Departure:</span> {selectedItem?.departureTime}
                </p>
              </>
            )}
            {type === "hotel" && (
              <>
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Hotel:</span> {selectedItem?.name}
                </p>
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Location:</span> {selectedItem?.city}
                </p>
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Rating:</span> {selectedItem?.rating} stars
                </p>
              </>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Complete Booking</Button>
          <Button variant="outline" className="w-full bg-transparent" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  )
}
