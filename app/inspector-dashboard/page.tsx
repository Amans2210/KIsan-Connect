"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Leaf, Upload } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import Link from "next/link"

export default function CropInspectorDashboard() {
  const [harvestDate, setHarvestDate] = useState<Date>()
  const [biddingStartDate, setBiddingStartDate] = useState<Date>()
  const [cropPhotos, setCropPhotos] = useState<File[]>([])

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setCropPhotos(Array.from(event.target.files))
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Here you would typically send the form data to your backend
    console.log("Form submitted")
    alert("Crop details submitted successfully. The crop details have been uploaded and are ready for auction.")
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-[#2B5C2B]" />
            <span className="text-xl font-bold text-[#2B5C2B]">Kisan Connect</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="/inspector-dashboard">
              Upload Crop Details
            </Link>
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#">
              Inspection History
            </Link>
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#">
              Profile
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-6 md:py-10">
          <h1 className="text-3xl font-bold mb-6 text-[#2B5C2B]">Crop Inspection Form</h1>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="farmerName">Farmer Name</Label>
                <Input id="farmerName" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="farmLocation">Farm Location</Label>
                <Input id="farmLocation" required />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cropType">Crop Type</Label>
                <Input id="cropType" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cropQualityGrade">Crop Quality Grade</Label>
                <Select required>
                  <SelectTrigger id="cropQualityGrade">
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">A</SelectItem>
                    <SelectItem value="B">B</SelectItem>
                    <SelectItem value="C">C</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cropPhotos">Crop Photos</Label>
              <div className="flex items-center gap-4">
                <Input
                  id="cropPhotos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <Label
                  htmlFor="cropPhotos"
                  className="flex items-center gap-2 px-4 py-2 bg-[#2B5C2B] text-white rounded-md cursor-pointer hover:bg-[#234A23] transition-colors"
                >
                  <Upload className="w-5 h-5" />
                  Upload Photos
                </Label>
                <span className="text-sm text-gray-600">
                  {cropPhotos.length} {cropPhotos.length === 1 ? "photo" : "photos"} selected
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expectedHarvestWeight">Expected Harvest Weight (tons)</Label>
                <Input id="expectedHarvestWeight" type="number" min="0" step="0.1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="landSize">Land Size (acres)</Label>
                <Input id="landSize" type="number" min="0" step="0.1" required />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Expected Harvest Completion Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !harvestDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {harvestDate ? format(harvestDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={harvestDate} onSelect={setHarvestDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>Bidding Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !biddingStartDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {biddingStartDate ? format(biddingStartDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={biddingStartDate} onSelect={setBiddingStartDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="minBiddingPrice">Minimum Bidding Price (₹ per ton)</Label>
              <Input id="minBiddingPrice" type="number" min="0" step="0.01" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="additionalNotes">Additional Notes</Label>
              <Textarea id="additionalNotes" />
            </div>
            <Button type="submit" className="w-full bg-[#2B5C2B] hover:bg-[#234A23]">
              Submit Crop Details
            </Button>
          </form>
        </div>
      </main>
      <footer className="border-t">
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

