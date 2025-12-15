"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sprout, Sun, Users, Shield } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<string>("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically validate credentials with your backend
    // For now, we'll just redirect based on role
    switch (selectedRole) {
      case "buyer":
        router.push("/buyer-dashboard")
        break
      case "farmer":
        router.push("/farmer-dashboard")
        break
      case "inspector":
        router.push("/inspector-dashboard")
        break
      default:
        alert("Please select a role")
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F8F5]">
      <header className="border-b bg-white">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center">
              <Sprout className="h-8 w-8 text-[#2B5C2B]" />
              <Sun className="h-6 w-6 text-[#2B5C2B] -ml-4 -mt-6" />
            </div>
            <span className="text-xl font-bold text-[#2B5C2B]">Kisan Connect</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 container max-w-md mx-auto px-4 py-8 md:py-16">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-center text-[#2B5C2B] mb-6">Log in to Kisan Connect</h1>
          
          <div className="mb-6">
            <Label className="block text-center mb-3">Select Your Role</Label>
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => setSelectedRole("buyer")}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRole === "buyer"
                    ? "border-[#2B5C2B] bg-[#2B5C2B]/10"
                    : "border-gray-200 hover:border-[#2B5C2B]/50"
                }`}
              >
                <Users className="h-6 w-6 mx-auto mb-2 text-[#2B5C2B]" />
                <span className="text-sm font-medium">Buyer</span>
              </button>
              <button
                onClick={() => setSelectedRole("farmer")}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRole === "farmer"
                    ? "border-[#2B5C2B] bg-[#2B5C2B]/10"
                    : "border-gray-200 hover:border-[#2B5C2B]/50"
                }`}
              >
                <Sprout className="h-6 w-6 mx-auto mb-2 text-[#2B5C2B]" />
                <span className="text-sm font-medium">Farmer</span>
              </button>
              <button
                onClick={() => setSelectedRole("inspector")}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRole === "inspector"
                    ? "border-[#2B5C2B] bg-[#2B5C2B]/10"
                    : "border-gray-200 hover:border-[#2B5C2B]/50"
                }`}
              >
                <Shield className="h-6 w-6 mx-auto mb-2 text-[#2B5C2B]" />
                <span className="text-sm font-medium">Inspector</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="you@example.com" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full bg-[#2B5C2B] hover:bg-[#234A23]">
              Log in
            </Button>
          </form>
          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/signup" className="text-[#2B5C2B] hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </main>
      <footer className="border-t bg-white">
        <div className="container flex flex-col gap-2 sm:flex-row py-6 w-full items-center px-4 md:px-6">
          <p className="text-xs text-gray-600">© 2025 Kisan Connect. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Terms of Service
            </Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Privacy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

