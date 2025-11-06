"use client"

import { useState } from "react"
import AuthForm from "@/components/auth-form"
import ChatInterface from "@/components/chat-interface"
import type { User } from "@/lib/auth"

export default function Home() {
  const [user, setUser] = useState<User | null>(null)

  if (!user) {
    return <AuthForm onSuccess={setUser} />
  }

  return <ChatInterface user={user} onLogout={() => setUser(null)} />
}
