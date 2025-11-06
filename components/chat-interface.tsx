"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import ChatMessage from "./chat-message"
import QuickActions from "./quick-actions"
import FlightSearch from "./flight-search"
import HotelSearch from "./hotel-search"
import DestinationSearch from "./destination-search"
import DestinationGuide from "./destination-guide"
import ItineraryBuilder from "./itinerary-builder"
import ItineraryView from "./itinerary-view"
import CustomerSupport from "./customer-support"
import UserProfile from "./user-profile"
import BookingModal from "./booking-modal"
import { Send, Menu, LogOut, Map, User } from "lucide-react"
import { getDestination } from "@/lib/destinations"
import type { Itinerary } from "@/lib/itinerary"
import type { User as UserType } from "@/lib/auth"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  component?:
    | "flight"
    | "hotel"
    | "destination-search"
    | "destination-guide"
    | "itinerary-builder"
    | "itinerary-view"
    | "customer-support"
    | "user-profile"
  destinationId?: string
  itinerary?: Itinerary
}

interface ChatInterfaceProps {
  user: UserType
  onLogout?: () => void
}

export default function ChatInterface({ user, onLogout }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Welcome back, ${user.name}! I'm your personal travel assistant. Whether you need help booking flights, finding hotels, exploring destinations, managing your itinerary, or getting customer support, I'm here to help. What would you like to do today?`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    type: "flight" as "flight" | "hotel" | "activity",
    item: null,
  })

  const handleNewChat = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: `Welcome back, ${user.name}! I'm your personal travel assistant. Whether you need help booking flights, finding hotels, exploring destinations, managing your itinerary, or getting customer support, I'm here to help. What would you like to do today?`,
        timestamp: new Date(),
      },
    ])
    setInput("")
    setBookingModal({ isOpen: false, type: "flight", item: null })
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      let component: Message["component"]
      let responseText = ""

      const lowerInput = input.toLowerCase()

      if (lowerInput.includes("flight") || lowerInput.includes("book flight") || lowerInput.includes("search flight")) {
        component = "flight"
        responseText = "I found flight options for you. Here are some available flights:"
      } else if (lowerInput.includes("hotel") || lowerInput.includes("accommodation") || lowerInput.includes("stay")) {
        component = "hotel"
        responseText = "Great! I found some hotels for you. Check out these options:"
      } else if (
        lowerInput.includes("destination") ||
        lowerInput.includes("where") ||
        lowerInput.includes("explore") ||
        lowerInput.includes("travel to")
      ) {
        component = "destination-search"
        responseText = "Let me help you find the perfect destination!"
      } else if (lowerInput.includes("itinerary") || lowerInput.includes("plan") || lowerInput.includes("schedule")) {
        component = "itinerary-builder"
        responseText = "Let's plan your perfect trip! Tell me about your travel dates and where you're going."
      } else if (
        lowerInput.includes("support") ||
        lowerInput.includes("help") ||
        lowerInput.includes("cancel") ||
        lowerInput.includes("refund") ||
        lowerInput.includes("complaint") ||
        lowerInput.includes("booking")
      ) {
        component = "customer-support"
        responseText = "I'm here to help with your bookings. Let me look up your reservation."
      } else if (
        lowerInput.includes("profile") ||
        lowerInput.includes("account") ||
        lowerInput.includes("settings") ||
        lowerInput.includes("preferences")
      ) {
        component = "user-profile"
        responseText = "Here's your profile. You can manage your preferences and view your travel information."
      } else {
        responseText = generateResponse(input)
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseText,
        timestamp: new Date(),
        component,
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleDestinationSelect = (destinationId: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: "Here's the destination guide for your selected location:",
      timestamp: new Date(),
      component: "destination-guide",
      destinationId,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const handleItineraryCreate = (itinerary: Itinerary) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: `Perfect! I've created your ${itinerary.duration}-day itinerary for ${itinerary.destination}. Here's your trip plan:`,
      timestamp: new Date(),
      component: "itinerary-view",
      itinerary,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const generateResponse = (userInput: string): string => {
    return "I'm here to help with your travel needs. You can ask me about flights, hotels, destinations, bookings, itineraries, customer support, or your profile. What can I assist you with?"
  }

  const handleQuickAction = (action: string) => {
    setInput(action)
  }

  return (
    <div className="flex h-full bg-background">
      {/* Sidebar */}
      <div
        className={`flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-0"
        } overflow-hidden`}
      >
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Map className="w-6 h-6 text-sidebar-primary" />
            <h1 className="text-xl font-bold">TravelAI</h1>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            <Button
              onClick={handleNewChat}
              className="w-full justify-start gap-2 bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground"
            >
              <span className="text-lg">+</span>
              New Chat
            </Button>

            {/* User Info */}
            <div className="p-3 bg-sidebar-accent/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-sidebar-foreground">{user.name}</p>
                  <p className="text-xs text-sidebar-foreground/60">{user.email}</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full text-xs bg-transparent text-sidebar-foreground hover:bg-sidebar-accent/20 border-sidebar-border"
                onClick={() => setInput("profile")}
              >
                View Profile
              </Button>
            </div>

            <div className="text-xs font-semibold text-sidebar-foreground/60">RECENT CHATS</div>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 text-sidebar-foreground text-sm">
              New York Trip
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 text-sidebar-foreground text-sm">
              Paris Itinerary
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 text-sidebar-foreground text-sm">
              Flight Assistance
            </button>
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="outline"
            onClick={onLogout}
            className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/20 bg-transparent border-sidebar-border"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
            <div>
              <h2 className="text-lg font-semibold">Travel Assistant</h2>
              <p className="text-xs text-muted-foreground">Your worldwide travel companion</p>
            </div>
          </div>
          <Button onClick={handleNewChat} variant="outline" size="sm" className="gap-2 bg-transparent">
            <span className="text-lg">+</span>
            New Chat
          </Button>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div key={message.id}>
                <ChatMessage message={message} />
                {message.component === "flight" && (
                  <FlightSearch
                    onSelectFlight={(flight) => setBookingModal({ isOpen: true, type: "flight", item: flight })}
                  />
                )}
                {message.component === "hotel" && (
                  <HotelSearch
                    onSelectHotel={(hotel) => setBookingModal({ isOpen: true, type: "hotel", item: hotel })}
                  />
                )}
                {message.component === "destination-search" && (
                  <DestinationSearch onSelectDestination={handleDestinationSelect} />
                )}
                {message.component === "destination-guide" && message.destinationId && (
                  <DestinationGuide destination={getDestination(message.destinationId)!} />
                )}
                {message.component === "itinerary-builder" && (
                  <ItineraryBuilder onCreateItinerary={handleItineraryCreate} />
                )}
                {message.component === "itinerary-view" && message.itinerary && (
                  <ItineraryView itinerary={message.itinerary} />
                )}
                {message.component === "customer-support" && <CustomerSupport />}
                {message.component === "user-profile" && <UserProfile user={user} />}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <Card className="bg-muted p-3 rounded-lg">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                    <div
                      className="w-2 h-2 rounded-full bg-primary animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-primary animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </Card>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Quick Actions (shown initially) */}
        {messages.length === 1 && (
          <div className="px-4 py-2 border-t border-border">
            <QuickActions onActionSelect={handleQuickAction} />
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-border bg-card p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <Input
                placeholder="Ask me about flights, hotels, destinations, bookings..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !input.trim()}
                className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModal.isOpen}
        onClose={() => setBookingModal({ ...bookingModal, isOpen: false })}
        type={bookingModal.type as "flight" | "hotel" | "activity"}
        selectedItem={bookingModal.item}
      />
    </div>
  )
}
