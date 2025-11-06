"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import type { User } from "@/lib/auth"
import { UserIcon, Mail, Phone, Palette, Bell } from "lucide-react"

interface UserProfileProps {
  user: User
  onUpdate?: (user: User) => void
}

const currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD"]
const languages = ["English", "Spanish", "French", "German", "Japanese", "Mandarin"]
const travelStyles = ["luxury", "budget", "comfort", "adventure"] as const

export default function UserProfile({ user, onUpdate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    currency: user.preferences.currency,
    language: user.preferences.language,
    travelStyle: user.preferences.travelStyle,
    notificationsEnabled: user.preferences.notificationsEnabled,
  })

  const handleSave = () => {
    const updatedUser: User = {
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      preferences: {
        ...user.preferences,
        currency: formData.currency,
        language: formData.language,
        travelStyle: formData.travelStyle,
        notificationsEnabled: formData.notificationsEnabled,
      },
    }
    onUpdate?.(updatedUser)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="w-full space-y-4">
        <Card className="p-4 bg-card">
          <h3 className="font-semibold text-foreground mb-4">Edit Profile</h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Full Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Email</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Phone</label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1-555-0123"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full mt-1 text-sm rounded-md border border-border bg-input text-foreground px-3 py-2"
                >
                  {currencies.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Language</label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  className="w-full mt-1 text-sm rounded-md border border-border bg-input text-foreground px-3 py-2"
                >
                  {languages.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Travel Style</label>
              <select
                value={formData.travelStyle}
                onChange={(e) => setFormData({ ...formData, travelStyle: e.target.value as any })}
                className="w-full mt-1 text-sm rounded-md border border-border bg-input text-foreground px-3 py-2"
              >
                {travelStyles.map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <Bell className="w-5 h-5 text-primary" />
              <label className="flex-1 text-sm font-medium text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notificationsEnabled}
                  onChange={(e) => setFormData({ ...formData, notificationsEnabled: e.target.checked })}
                  className="mr-2"
                />
                Enable Travel Notifications
              </label>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button onClick={handleSave} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Save Changes
            </Button>
            <Button
              onClick={() => setIsEditing(false)}
              variant="outline"
              className="bg-muted hover:bg-muted/80 text-foreground border-border"
            >
              Cancel
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      {/* Profile Header */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-6 rounded-lg">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <UserIcon className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="opacity-80">{user.email}</p>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3">Contact Information</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm text-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="text-sm text-foreground">{user.phone || "Not provided"}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          Preferences
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Currency</p>
            <p className="text-sm font-medium text-foreground">{user.preferences.currency}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Language</p>
            <p className="text-sm font-medium text-foreground">{user.preferences.language}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Travel Style</p>
            <p className="text-sm font-medium text-foreground capitalize">{user.preferences.travelStyle}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Notifications</p>
            <p className="text-sm font-medium text-foreground">
              {user.preferences.notificationsEnabled ? "Enabled" : "Disabled"}
            </p>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Saved Destinations</p>
          <p className="text-2xl font-bold text-primary">{user.savedDestinations.length}</p>
        </Card>
        <Card className="p-4 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Active Bookings</p>
          <p className="text-2xl font-bold text-primary">{user.bookings.length}</p>
        </Card>
      </div>

      {/* Edit Button */}
      <Button
        onClick={() => setIsEditing(true)}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
      >
        Edit Profile
      </Button>
    </div>
  )
}
