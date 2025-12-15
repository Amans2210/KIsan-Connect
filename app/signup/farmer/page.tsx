"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Sprout, Sun } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function FarmerSignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    location: "",
    totalLand: "",
    cropsGrown: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    // For now, we'll just redirect to the farmer dashboard
    router.push("/farmer-dashboard")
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
      <main className="flex-1 container max-w-2xl mx-auto px-4 py-8 md:py-16">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-center text-[#2B5C2B] mb-6">Farmer Sign Up</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input 
                  id="firstName" 
                  required 
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input 
                  id="lastName" 
                  required 
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                required 
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                required 
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input 
                id="location" 
                placeholder="City, State" 
                required 
                value={formData.location}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="totalLand">Total Land (in acres)</Label>
              <Input 
                id="totalLand" 
                type="number" 
                min="0" 
                step="0.1" 
                required 
                value={formData.totalLand}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cropsGrown">Types of Crops Grown</Label>
              <Textarea 
                id="cropsGrown" 
                placeholder="e.g., Wheat, Rice, Corn" 
                required 
                value={formData.cropsGrown}
                onChange={handleChange}
              />
            </div>
            <Button type="submit" className="w-full bg-[#2B5C2B] hover:bg-[#234A23]">
              Create Account
            </Button>
          </form>
          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-[#2B5C2B] hover:underline">
                Log in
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

