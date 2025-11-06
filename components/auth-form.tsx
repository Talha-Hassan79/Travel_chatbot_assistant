"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { createUser, findUserByEmail } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { Map } from "lucide-react"

interface AuthFormProps {
  onSuccess?: (user: User) => void
}

type AuthStep = "login" | "signup"

export default function AuthForm({ onSuccess }: AuthFormProps) {
  const [step, setStep] = useState<AuthStep>("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    setError("")
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const user = findUserByEmail(email)
      if (user && password.length > 0) {
        onSuccess?.(user)
      } else {
        setError("Invalid email or password")
      }
      setIsLoading(false)
    }, 500)
  }

  const handleSignup = async () => {
    setError("")

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields")
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const existingUser = findUserByEmail(email)
      if (existingUser) {
        setError("Email already registered")
      } else {
        const newUser = createUser(name, email, password)
        onSuccess?.(newUser)
      }
      setIsLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-6 bg-card rounded-lg">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Map className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">TravelAI</h1>
        </div>

        {step === "login" ? (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Welcome Back</h2>
              <p className="text-sm text-muted-foreground">Sign in to your TravelAI account</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Email</label>
                <Input
                  type="email"
                  placeholder="laiba@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setError("")
                  }}
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError("")
                  }}
                  className="mt-1"
                />
              </div>

              {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

              <Button
                onClick={handleLogin}
                disabled={isLoading || !email || !password}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-card text-muted-foreground">New to TravelAI?</span>
              </div>
            </div>

            <Button
              onClick={() => {
                setStep("signup")
                setError("")
                setEmail("")
                setPassword("")
              }}
              variant="outline"
              className="w-full bg-muted hover:bg-muted/80 text-foreground border-border"
            >
              Create Account
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Create Account</h2>
              <p className="text-sm text-muted-foreground">Join TravelAI to start planning your trips</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                <Input
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    setError("")
                  }}
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Email</label>
                <Input
                  type="email"
                  placeholder="laiba@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setError("")
                  }}
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError("")
                  }}
                  className="mt-1"
                />
              </div>

              {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

              <Button
                onClick={handleSignup}
                disabled={isLoading || !name || !email || !password}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Creating account..." : "Create Account"}
              </Button>
            </div>

            <Button
              onClick={() => {
                setStep("login")
                setError("")
                setEmail("")
                setPassword("")
                setName("")
              }}
              variant="outline"
              className="w-full bg-muted hover:bg-muted/80 text-foreground border-border"
            >
              Back to Sign In
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
